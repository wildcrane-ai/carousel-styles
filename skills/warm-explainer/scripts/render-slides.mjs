#!/usr/bin/env node
/**
 * Deterministic PNG still & seamless MP4 loop exporter for warm-explainer TSX/HTML slides.
 *
 * Usage:
 *   node scripts/render-slides.mjs --slides ./my-post --out ./out [--video] [--fps 30] [--page 2]
 *
 * Requirements:
 *   - Node 20+, Chrome/Chromium (set CHROME if outside standard paths), ffmpeg on PATH for --video.
 *   - For .tsx slides, resolves react, react-dom/server, and sucrase from nearby node_modules or NODE_PATH.
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};

const slidesArg = flag('slides', '');
if (!slidesArg) {
  console.error('Usage: node render-slides.mjs --slides <dir-or-file> --out <dir> [--video] [--fps 30] [--page <n>]');
  process.exit(1);
}
const slidesPath = path.resolve(slidesArg);
const outDir = path.resolve(flag('out', './out'));
const wantVideo = args.includes('--video');
const fps = Number(flag('fps', 30));
const onlyPage = Number(flag('page', 0));

const chrome =
  process.env.CHROME ||
  [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].find((p) => fs.existsSync(p));
if (!chrome) throw new Error('No Chrome/Chromium found; set CHROME to its path.');

function resolvePackage(pkgName, searchRoots) {
  for (const root of searchRoots) {
    if (!root || !fs.existsSync(root)) continue;
    try {
      const req = createRequire(path.join(root, 'package.json'));
      return req(pkgName);
    } catch {
      // keep searching
    }
  }
  throw new Error(
    `Cannot resolve "${pkgName}". Install react, react-dom, and sucrase in your project or pass NODE_PATH.`,
  );
}

function buildSearchRoots(entryFile) {
  const roots = new Set();
  const addParents = (start) => {
    let cur = path.resolve(start);
    for (let i = 0; i < 8; i++) {
      roots.add(cur);
      for (const sub of ['cli', 'web', 'runner']) {
        const cand = path.join(cur, sub);
        if (fs.existsSync(path.join(cand, 'node_modules'))) roots.add(cand);
      }
      const next = path.dirname(cur);
      if (next === cur) break;
      cur = next;
    }
  };
  addParents(path.dirname(entryFile));
  addParents(process.cwd());
  if (process.env.NODE_PATH) {
    for (const p of process.env.NODE_PATH.split(path.delimiter)) {
      if (p) roots.add(p);
    }
  }
  return Array.from(roots);
}

const CODE_EXTS = ['.tsx', '.ts', '.jsx', '.js', '.mjs'];

function resolveLocalModule(id, fromFile) {
  const base = path.resolve(path.dirname(fromFile), id);
  const candidates = path.extname(base)
    ? [base]
    : [...CODE_EXTS.map((ext) => base + ext), ...CODE_EXTS.map((ext) => path.join(base, `index${ext}`))];
  const hit = candidates.find((c) => fs.statSync(c, { throwIfNoEntry: false })?.isFile());
  if (!hit) throw new Error(`Module not found: "${id}" imported from ${fromFile}`);
  return hit;
}

function inlineCssUrls(css, cssFile) {
  const dir = path.dirname(cssFile);
  return css.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g, (full, quote, raw) => {
    if (/^(?:data:|https?:|file:|blob:|\/)/i.test(raw)) return full;
    const abs = path.resolve(dir, raw);
    if (!fs.existsSync(abs)) return full;
    return `url(${JSON.stringify(pathToFileURL(abs).href)})`;
  });
}

function compileTsxToHtml(entryFile) {
  const roots = buildSearchRoots(entryFile);
  const React = resolvePackage('react', roots);
  const JSX = resolvePackage('react/jsx-runtime', roots);
  const { renderToStaticMarkup } = resolvePackage('react-dom/server', roots);
  const { transform } = resolvePackage('sucrase', roots);

  const cssChunks = [];
  const seenCss = new Set();
  const moduleCache = new Map();

  function loadModule(file) {
    if (moduleCache.has(file)) return moduleCache.get(file).exports;
    if (file.endsWith('.css')) {
      if (!seenCss.has(file)) {
        seenCss.add(file);
        cssChunks.push(inlineCssUrls(fs.readFileSync(file, 'utf8'), file));
      }
      return {};
    }
    const source = fs.readFileSync(file, 'utf8');
    const { code } = transform(source, {
      transforms: ['typescript', 'jsx', 'imports'],
      jsxRuntime: 'automatic',
      production: true,
      filePath: file,
    });
    const mod = { exports: {} };
    moduleCache.set(file, mod);
    const localRequire = (id) => {
      if (id === 'react') return React;
      if (id === 'react/jsx-runtime' || id === 'react/jsx-dev-runtime') return JSX;
      if (id.startsWith('.') || path.isAbsolute(id)) return loadModule(resolveLocalModule(id, file));
      return resolvePackage(id, roots);
    };
    const fn = vm.runInThisContext(`(function(module, exports, require) {\n${code}\n})`, { filename: file });
    fn(mod, mod.exports, localRequire);
    return mod.exports;
  }

  const entryMod = loadModule(entryFile);
  const Component = entryMod.default;
  if (typeof Component !== 'function') {
    throw new Error(`${entryFile}: expected a default React component export.`);
  }
  const markup = renderToStaticMarkup(React.createElement(Component));
  const canvas = entryMod.previewCanvas || { width: 1080, height: 1350 };
  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>${cssChunks.join('\n')}</style>
</head>
<body>${markup}</body>
</html>`;
  return { html, width: Number(canvas.width) || 1080, height: Number(canvas.height) || 1350 };
}

function collectSlides(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  return fs
    .readdirSync(target)
    .filter((f) => /\.(?:tsx|html?)$/i.test(f) && !f.startsWith('_'))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((f) => path.join(target, f));
}

const slideFiles = collectSlides(slidesPath);
if (slideFiles.length === 0) {
  throw new Error(`No .tsx or .html slide files found in ${slidesPath}`);
}

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'warm-render-'));
const profile = path.join(tempRoot, 'chrome-profile');
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const browser = spawn(
  chrome,
  [
    '--headless=new',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

let ws;
try {
  const portFile = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; !fs.existsSync(portFile) || !fs.readFileSync(portFile, 'utf8').includes('\n'); i++) {
    if (i > 120) throw new Error('Chrome DevTools failed to start.');
    await new Promise((r) => setTimeout(r, 100));
  }
  const port = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const target = targets.find((t) => t.type === 'page');
  if (!target) throw new Error('No Chrome page target found.');

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));

  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evalJs = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;
  const capturePng = async () => Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64');

  for (let idx = 0; idx < slideFiles.length; idx++) {
    const pageNum = idx + 1;
    if (onlyPage && pageNum !== onlyPage) continue;
    const file = slideFiles[idx];
    const stem = path.basename(file, path.extname(file));
    let htmlFile = file;
    let width = 1080;
    let height = 1350;

    if (/\.tsx$/i.test(file)) {
      const compiled = compileTsxToHtml(file);
      width = compiled.width;
      height = compiled.height;
      htmlFile = path.join(tempRoot, `${stem}.html`);
      fs.writeFileSync(htmlFile, compiled.html, 'utf8');
    }

    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    const url = `${pathToFileURL(htmlFile).href}?still=1&seq=${pageNum}`;
    await send('Page.navigate', { url });

    for (let w = 0; ; w++) {
      const ready = await evalJs(`location.search.includes("seq=${pageNum}") && window.__WARM_READY === true`);
      if (ready) break;
      if (w > 120) throw new Error(`Slide ${file} timed out waiting for window.__WARM_READY`);
      await new Promise((r) => setTimeout(r, 100));
    }

    const meta = (await evalJs('window.__WARM_META')) || { width, height, loop: 0, stillAt: 0 };
    if (meta.width !== width || meta.height !== height) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: meta.width,
        height: meta.height,
        deviceScaleFactor: 1,
        mobile: false,
      });
    }

    await evalJs(`window.seek && window.seek(${Number(meta.stillAt) || 0})`);
    const pngPath = path.join(outDir, `${stem}.png`);
    fs.writeFileSync(pngPath, await capturePng());
    console.log(pngPath);

    if (!wantVideo || !meta.loop || meta.loop <= 0) continue;

    const mp4Path = path.join(outDir, `${stem}.mp4`);
    const ff = spawn(
      'ffmpeg',
      [
        '-v',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-i',
        '-',
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-crf',
        '18',
        '-movflags',
        '+faststart',
        mp4Path,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );

    const totalFrames = Math.round(meta.loop * fps);
    for (let f = 0; f < totalFrames; f++) {
      await evalJs(`window.seek(${f / fps})`);
      const buf = await capturePng();
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
    }
    ff.stdin.end();
    const exitCode = await new Promise((r) => ff.on('close', r));
    if (exitCode !== 0) throw new Error(`ffmpeg exited with code ${exitCode} for ${mp4Path}`);
    console.log(mp4Path);
  }
} finally {
  if (ws) ws.close();
  browser.kill();
  await new Promise((r) => browser.on('exit', r));
  fs.rmSync(tempRoot, { recursive: true, force: true, maxRetries: 5 });
}
