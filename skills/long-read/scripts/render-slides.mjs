#!/usr/bin/env node
// Deterministic PNG still exporter for long-read TSX carousel slides.
//
// Usage:
//   node scripts/render-slides.mjs --slides <slide-dir> --out <out-dir> [--page <n>] [--scale <1|2>]
//
// Discovers every numbered or top-level *.tsx slide in <slide-dir>, renders it via React SSR +
// headless Chrome at its exported `previewCanvas` dimensions (default 1080x1350), and writes
// `<basename>.png` into <out-dir>.

import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};

const slidesDir = path.resolve(flag('slides', '.'));
const outDir = path.resolve(flag('out', path.join(slidesDir, 'out')));
const onlyPage = flag('page') ? Number(flag('page')) : null;
const scale = Number(flag('scale', '1'));
const here = path.dirname(fileURLToPath(import.meta.url));

function findChrome() {
  const candidates = [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('No Chrome/Chromium binary found; set CHROME=/path/to/chrome.');
  return found;
}

function resolvePackage(pkgName) {
  const topPkg = pkgName.startsWith('@') ? pkgName.split('/').slice(0, 2).join('/') : pkgName.split('/')[0];
  const roots = new Set([process.cwd(), slidesDir, here]);
  for (const base of [process.cwd(), slidesDir, here]) {
    let cur = base;
    for (let i = 0; i < 8; i++) {
      roots.add(cur);
      for (const sub of ['runner', 'cli', 'web', 'website', 'cloud']) {
        const cand = path.join(cur, sub);
        if (fs.existsSync(path.join(cand, 'node_modules', topPkg))) roots.add(cand);
      }
      const parent = path.dirname(cur);
      if (parent === cur) break;
      cur = parent;
    }
  }
  for (const root of roots) {
    try {
      const req = createRequire(path.join(root, 'package.json'));
      return req.resolve(pkgName);
    } catch {}
  }
  throw new Error(`Could not resolve package "${pkgName}". Install esbuild, react, and react-dom or run inside a workspace that has them.`);
}

const reactPath = resolvePackage('react');
const jsxRuntimePath = resolvePackage('react/jsx-runtime');
const esbuild = createRequire(import.meta.url)(resolvePackage('esbuild'));
const React = createRequire(import.meta.url)(reactPath);
const ReactDOMServer = createRequire(import.meta.url)(resolvePackage('react-dom/server'));
const chrome = findChrome();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

function startStaticServer(rootDir, htmlMap) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      const pathname = decodeURIComponent(reqUrl.pathname);
      if (htmlMap.has(pathname)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(htmlMap.get(pathname));
        return;
      }
      const filePath = path.resolve(rootDir, pathname.replace(/^\/+/, ''));
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function rebaseCssUrls(css, cssFile, serveRoot) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (match, quote, rawUrl) => {
    if (/^(?:data:|https?:|\/|#)/i.test(rawUrl)) return match;
    const abs = path.resolve(path.dirname(cssFile), rawUrl);
    const rel = path.relative(serveRoot, abs).split(path.sep).join('/');
    return `url("/${rel}")`;
  });
}

function discoverSlides(dir) {
  const sbPath = path.join(dir, 'storyboard.yaml');
  if (fs.existsSync(sbPath)) {
    const raw = fs.readFileSync(sbPath, 'utf8');
    const fromYaml = [...raw.matchAll(/^\s*-\s*src:\s*([^\s#]+)\s*$/gm)]
      .map((m) => m[1].replace(/^['"]|['"]$/g, ''))
      .filter((f) => f.endsWith('.tsx') && fs.existsSync(path.join(dir, f)));
    if (fromYaml.length) return fromYaml;
  }
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.tsx'))
    .sort();
}

const slideFiles = discoverSlides(slidesDir);

if (!slideFiles.length) {
  throw new Error(`No .tsx slide files found in ${slidesDir}`);
}

const targets = onlyPage ? [slideFiles[onlyPage - 1]].filter(Boolean) : slideFiles;
if (!targets.length) {
  throw new Error(`--page ${onlyPage} out of range (1..${slideFiles.length})`);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'long-read-render-'));
fs.mkdirSync(outDir, { recursive: true });

// Walk up serve root when slides import relative primitives (e.g. ../primitives or ../../primitives)
let serveRoot = slidesDir;
for (const f of targets) {
  const src = fs.readFileSync(path.join(slidesDir, f), 'utf8');
  const m = src.match(/from\s+['"](\.\.\/(?:\.\.\/)*primitives)['"]/);
  if (m) {
    const candidate = path.dirname(path.resolve(slidesDir, m[1]));
    if (serveRoot.startsWith(candidate)) serveRoot = candidate;
  }
}
const slideSubPath = path.relative(serveRoot, slidesDir).split(path.sep).join('/');

const htmlMap = new Map();
const { server, port } = await startStaticServer(serveRoot, htmlMap);

try {
  for (const file of targets) {
    const entry = path.join(slidesDir, file);
    const collectedCss = [];
    const cssPlugin = {
      name: 'collect-css',
      setup(build) {
        build.onLoad({ filter: /\.css$/ }, (loadArgs) => {
          const raw = fs.readFileSync(loadArgs.path, 'utf8');
          collectedCss.push(rebaseCssUrls(raw, loadArgs.path, serveRoot));
          return { contents: '', loader: 'js' };
        });
      },
    };

    const bundlePath = path.join(tmpDir, `${path.basename(file, '.tsx')}.cjs`);
    await esbuild.build({
      entryPoints: [entry],
      bundle: true,
      platform: 'node',
      format: 'cjs',
      jsx: 'automatic',
      outfile: bundlePath,
      alias: {
        react: reactPath,
        'react/jsx-runtime': jsxRuntimePath,
      },
      plugins: [cssPlugin],
      logLevel: 'silent',
    });

    const req = createRequire(import.meta.url);
    delete req.cache[bundlePath];
    const mod = req(bundlePath);
    const Component = mod.default;
    if (typeof Component !== 'function') {
      throw new Error(`${file} must export a default React component.`);
    }
    const canvas = mod.previewCanvas || { width: 1080, height: 1350 };
    const width = Number(canvas.width || 1080);
    const height = Number(canvas.height || 1350);

    const markup = ReactDOMServer.renderToStaticMarkup(React.createElement(Component));
    const baseHref = slideSubPath ? `/${slideSubPath}/` : '/';
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<base href="${baseHref}">
<style>
${collectedCss.join('\n')}
html, body { margin: 0; padding: 0; width: ${width}px; height: ${height}px; overflow: hidden; }
</style>
</head>
<body>${markup}</body>
</html>`;

    const route = `/__slide_${path.basename(file, '.tsx')}.html`;
    htmlMap.set(route, html);
    const outPng = path.join(outDir, `${path.basename(file, '.tsx')}.png`);

    await execFileAsync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        `--force-device-scale-factor=${scale}`,
        '--virtual-time-budget=3000',
        `--window-size=${width},${height}`,
        `--screenshot=${outPng}`,
        `http://127.0.0.1:${port}${route}`,
      ],
      { maxBuffer: 10 * 1024 * 1024 }
    );
    console.log(`${outPng} (${width}x${height})`);
  }
} finally {
  server.closeAllConnections?.();
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
