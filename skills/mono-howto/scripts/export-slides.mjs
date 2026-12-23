#!/usr/bin/env node
// Deterministic PNG + seamless MP4 loop exporter for mono-howto TSX or HTML slides.
//
// Usage:
//   node scripts/export-slides.mjs <slides-dir-or-file> --out <out-dir> [--fps 30] [--no-video] [--only 05-step-screen.tsx]
//
// Requirements: Node 22+, Google Chrome / Chromium (or CHROME env var), ffmpeg on PATH (for MP4).
// For .tsx inputs, resolves react + react-dom/server + (sucrase or esbuild) from nearby node_modules.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const positional = args.filter((a, i) => !a.startsWith('--') && (i === 0 || !args[i - 1].startsWith('--') || args[i - 1] === '--no-video'));
const inputPath = path.resolve(positional[0] || '.');
const outDir = path.resolve(flag('out', 'out'));
const fps = Number(flag('fps', 30));
const renderVideo = !args.includes('--no-video');
const only = flag('only', '');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
};

function findModule(name, startDirs) {
  const checked = new Set();
  for (const start of startDirs) {
    let dir = path.resolve(start);
    while (!checked.has(dir)) {
      checked.add(dir);
      const candidates = [dir, path.join(dir, 'cli'), path.join(dir, 'web'), path.join(dir, 'runner')];
      for (const base of candidates) {
        try {
          const req = createRequire(path.join(base, 'package.json'));
          return req(name);
        } catch {}
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  throw new Error(`Cannot resolve "${name}". Install react, react-dom, and sucrase (or esbuild) in a parent workspace.`);
}

const CODE_EXTS = ['.tsx', '.ts', '.jsx', '.js', '.mjs'];

function resolveLocal(id, from, root) {
  const base = path.resolve(path.dirname(from), id);
  const tries = path.extname(base) ? [base] : [...CODE_EXTS.map((e) => base + e), ...CODE_EXTS.map((e) => path.join(base, `index${e}`))];
  const hit = tries.find((f) => fs.statSync(f, { throwIfNoEntry: false })?.isFile());
  if (!hit) throw new Error(`Cannot resolve ${id} from ${from}`);
  return hit;
}

function rebaseCssUrls(css, cssFile, serveRoot) {
  return css
    .replace(/@import\s+["']tailwindcss["'];?/g, '')
    .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (full, quote, target) => {
      if (/^(data:|https?:|\/)/i.test(target)) return full;
      const abs = path.resolve(path.dirname(cssFile), target);
      const rel = path.relative(serveRoot, abs).split(path.sep).join('/');
      return `url(${quote}/${rel}${quote})`;
    });
}

function renderTsxToHtml(entryFile, serveRoot) {
  const searchDirs = [path.dirname(entryFile), process.cwd(), path.dirname(new URL(import.meta.url).pathname)];
  const React = findModule('react', searchDirs);
  const JSX = findModule('react/jsx-runtime', searchDirs);
  const { renderToStaticMarkup } = findModule('react-dom/server', searchDirs);

  let transpile;
  try {
    const { transform } = findModule('sucrase', searchDirs);
    transpile = (code, filePath) =>
      transform(code, { transforms: ['typescript', 'jsx', 'imports'], jsxRuntime: 'automatic', production: true, filePath }).code;
  } catch {
    const esbuild = findModule('esbuild', searchDirs);
    transpile = (code, filePath) =>
      esbuild.transformSync(code, {
        loader: filePath.endsWith('.tsx') ? 'tsx' : filePath.endsWith('.ts') ? 'ts' : 'jsx',
        format: 'cjs',
        jsx: 'automatic',
        sourcefile: filePath,
      }).code;
  }

  const sheets = [];
  const cache = new Map();
  const sandbox = { React, console };
  const ctx = vm.createContext(sandbox);

  const load = (file) => {
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} };
    cache.set(file, mod);
    const src = fs.readFileSync(file, 'utf8');
    const js = transpile(src, file);
    const req = (id) => {
      if (id === 'react') return React;
      if (id === 'react/jsx-runtime' || id === 'react/jsx-dev-runtime') return JSX;
      if (!id.startsWith('.')) return findModule(id, searchDirs);
      const target = resolveLocal(id, file, serveRoot);
      if (target.endsWith('.css')) {
        if (!sheets.includes(target)) sheets.push(target);
        return {};
      }
      return load(target);
    };
    const fn = vm.runInContext(`(function(module, exports, require) {\n${js}\n})`, ctx, { filename: file });
    fn(mod, mod.exports, req);
    return mod.exports;
  };

  const exported = load(entryFile);
  if (typeof exported.default !== 'function') return null;
  const width = Number(exported.previewCanvas?.width) || 1080;
  const height = Number(exported.previewCanvas?.height) || 1350;
  const markup = renderToStaticMarkup(React.createElement(exported.default));
  const css = sheets.map((f) => rebaseCssUrls(fs.readFileSync(f, 'utf8'), f, serveRoot)).join('\n');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="margin:0;overflow:hidden">${markup}</body></html>`;
  return { html, width, height };
}

function startStaticServer(rootDir, virtualPages) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
      if (virtualPages.has(pathname)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(virtualPages.get(pathname));
        return;
      }
      const filePath = path.join(rootDir, pathname.replace(/^\/+/, ''));
      if (!filePath.startsWith(rootDir) || !fs.statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const stat = fs.statSync(filePath);
      const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
      const range = req.headers.range;
      if (range) {
        const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
        const start = Number(startStr);
        const end = endStr ? Number(endStr) : stat.size - 1;
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': type,
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
      } else {
        res.writeHead(200, {
          'Content-Length': stat.size,
          'Accept-Ranges': 'bytes',
          'Content-Type': type,
        });
        fs.createReadStream(filePath).pipe(res);
      }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

const chrome =
  process.env.CHROME ||
  [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].find((p) => fs.existsSync(p));
if (!chrome) throw new Error('Chrome/Chromium not found; set CHROME=/path/to/chrome.');

const stat = fs.statSync(inputPath);
const serveRoot = stat.isDirectory() ? inputPath : path.dirname(inputPath);
const entries = stat.isDirectory()
  ? fs
      .readdirSync(inputPath)
      .filter((f) => /\.(tsx|html|htm)$/i.test(f) && !f.startsWith('_'))
      .sort()
      .map((f) => path.join(inputPath, f))
  : [inputPath];

const targets = entries.filter((f) => !only || path.basename(f) === only);
const virtualPages = new Map();
const slides = [];

for (const file of targets) {
  const base = path.basename(file, path.extname(file));
  if (file.endsWith('.tsx')) {
    const rendered = renderTsxToHtml(file, serveRoot);
    if (!rendered) continue;
    const route = `/__slide_${base}.html`;
    virtualPages.set(route, rendered.html);
    slides.push({ base, route, width: rendered.width, height: rendered.height });
  } else {
    const html = fs.readFileSync(file, 'utf8');
    const m = html.match(/wildcrane-preview-canvas["']\s+content=["'](\d+)x(\d+)["']/i);
    const width = m ? Number(m[1]) : 1080;
    const height = m ? Number(m[2]) : 1350;
    slides.push({ base, route: `/${path.basename(file)}`, width, height });
  }
}

if (!slides.length) {
  console.error('No renderable .tsx or .html slides found.');
  process.exit(1);
}

const { server, port } = await startStaticServer(serveRoot, virtualPages);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mono-howto-export-'));
const browser = spawn(
  chrome,
  [
    '--headless=new',
    '--hide-scrollbars',
    '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const portFile = path.join(profile, 'DevToolsActivePort');
for (let i = 0; !fs.existsSync(portFile) || !fs.readFileSync(portFile, 'utf8').includes('\n'); i++) {
  if (i > 120) throw new Error('Headless Chrome did not start.');
  await new Promise((r) => setTimeout(r, 100));
}
const cdpPort = fs.readFileSync(portFile, 'utf8').split('\n')[0];
const pageTarget = (await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let msgId = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
const evalJs = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text || 'Runtime error');
  return res.result?.value;
};
const screenshot = async () => Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64');

const SEEK_HELPER = `
window.__monoSeek = async (seconds) => {
  const ms = seconds * 1000;
  for (const anim of document.getAnimations({ subtree: true })) {
    anim.pause();
    anim.currentTime = ms;
  }
  for (const v of document.querySelectorAll('video')) {
    v.pause();
    const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0;
    const target = d ? (seconds % d) : 0;
    if (Math.abs(v.currentTime - target) > 0.002) {
      await new Promise((resolve) => {
        const done = () => resolve();
        v.addEventListener('seeked', done, { once: true });
        setTimeout(done, 400);
        v.currentTime = target;
      });
    }
  }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
};
`;

fs.mkdirSync(outDir, { recursive: true });

try {
  for (const slide of slides) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: slide.width,
      height: slide.height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}${slide.route}` });
    await evalJs(`(async () => {
      for (let i = 0; i < 100 && document.readyState !== 'complete'; i++) await new Promise(r => setTimeout(r, 50));
      await document.fonts.ready;
      await Promise.all([...document.querySelectorAll('img')].map(img => img.decode().catch(() => {})));
      await Promise.all([...document.querySelectorAll('video')].map(v => new Promise(r => {
        if (v.readyState >= 2) return r();
        v.addEventListener('loadeddata', r, { once: true });
        v.addEventListener('error', r, { once: true });
        setTimeout(r, 3000);
      })));
      ${SEEK_HELPER}
      return true;
    })()`);

    const meta = await evalJs(`(() => {
      const root = document.querySelector('[data-mono-page]');
      const declaredLoop = Number(root?.getAttribute('data-mono-loop') || 0);
      const declaredStill = root?.getAttribute('data-mono-still');
      const videos = [...document.querySelectorAll('video')].map(v => Number.isFinite(v.duration) ? v.duration : 0).filter(d => d > 0);
      const videoLoop = videos.length ? Math.min(12, Math.round(Math.max(...videos) * 10) / 10) : 0;
      const loop = declaredLoop || videoLoop;
      const still = declaredStill !== null && declaredStill !== '' ? Number(declaredStill) : (loop ? loop * 0.5 : 0);
      return { loop, still };
    })()`);

    await evalJs(`window.__monoSeek(${meta.still})`);
    const pngPath = path.join(outDir, `${slide.base}.png`);
    fs.writeFileSync(pngPath, await screenshot());
    console.log(pngPath);

    if (!renderVideo || !meta.loop) continue;
    const mp4Path = path.join(outDir, `${slide.base}.mp4`);
    const ff = spawn(
      'ffmpeg',
      [
        '-v', 'error', '-y',
        '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(fps), '-i', '-',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart',
        mp4Path,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    const totalFrames = Math.round(meta.loop * fps);
    for (let f = 0; f < totalFrames; f++) {
      await evalJs(`window.__monoSeek(${(f / fps).toFixed(4)})`);
      const frame = await screenshot();
      if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise((resolve, reject) => {
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}`))));
    });
    console.log(mp4Path);
  }
} finally {
  ws.close();
  browser.kill();
  server.close();
  await new Promise((r) => browser.on('exit', r));
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
