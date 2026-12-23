#!/usr/bin/env node
/**
 * Render any TSX carousel slide directory to PNGs using local esbuild + react + headless Chromium.
 * Automatically intercepts CDN font URLs from `.font-cache/manifest.json` when present
 * (run `npm run fetch-fonts` first for deterministic offline rendering).
 *
 * Usage:
 *   npm run render -- --slides skills/kanso-editorial/examples --out out/kanso
 *   npm run render -- --slides skills/kanso-editorial/examples --out out/kanso --offline
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import esbuild from 'esbuild'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)

if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
  console.log(`Usage: npm run render -- --slides <dir> --out <out-dir> [--chrome <path>] [--offline]`)
  process.exit(0)
}

let slidesDir = ''
let outDir = ''
let chromeOverride = process.env.CHROME || ''
let offlineOnly = false

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--slides') slidesDir = args[++i]
  else if (args[i] === '--out' || args[i] === '-o') outDir = args[++i]
  else if (args[i] === '--chrome') chromeOverride = args[++i]
  else if (args[i] === '--offline') offlineOnly = true
  else if (!args[i].startsWith('-') && !slidesDir) slidesDir = args[i]
}

if (!slidesDir) {
  console.error('Missing --slides <dir>')
  process.exit(2)
}
slidesDir = path.resolve(slidesDir)
outDir = path.resolve(outDir || path.join(ROOT, 'out', path.basename(path.dirname(slidesDir))))
fs.mkdirSync(outDir, { recursive: true })

function findChromeBinary() {
  if (chromeOverride && fs.existsSync(chromeOverride)) return chromeOverride
  const home = os.homedir()
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    path.join(home, '.cache/hyperframes/chrome/chrome-headless-shell'),
  ]
  const pwDirs = [
    path.join(home, 'Library/Caches/ms-playwright'),
    path.join(home, '.cache/ms-playwright'),
  ]
  for (const pwDir of pwDirs) {
    if (!fs.existsSync(pwDir)) continue
    for (const entry of fs.readdirSync(pwDir).sort().reverse()) {
      if (entry.startsWith('chromium_headless_shell-')) {
        for (const arch of ['chrome-headless-shell-mac-arm64', 'chrome-headless-shell-mac-x64', 'chrome-headless-shell-linux64']) {
          candidates.push(path.join(pwDir, entry, arch, 'chrome-headless-shell'))
        }
      }
    }
  }
  for (const c of candidates) {
    if (fs.existsSync(c)) return c
  }
  throw new Error('No Chrome/Chromium binary found. Install Chrome or set CHROME=/path/to/chrome.')
}

function loadFontCache() {
  const candidates = [
    path.join(process.cwd(), '.font-cache'),
    path.join(ROOT, '.font-cache'),
  ]
  for (const dir of candidates) {
    const manifestFile = path.join(dir, 'manifest.json')
    if (fs.existsSync(manifestFile)) {
      const raw = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
      const map = new Map()
      for (const [url, file] of Object.entries(raw)) {
        const full = path.join(dir, file)
        if (fs.existsSync(full)) map.set(url, full)
      }
      return map
    }
  }
  return new Map()
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
}

const virtualFiles = new Map()

function startStaticServer(serveRoots) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
      if (virtualFiles.has(urlPath)) {
        const entry = virtualFiles.get(urlPath)
        res.writeHead(200, { 'Content-Type': entry.type })
        res.end(entry.body)
        return
      }
      const cleanRel = urlPath.replace(/^\/+/, '')
      for (const rootDir of serveRoots) {
        const filePath = path.resolve(rootDir, cleanRel)
        if (filePath.startsWith(rootDir + path.sep) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase()
          res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
          fs.createReadStream(filePath).pipe(res)
          return
        }
      }
      res.writeHead(404)
      res.end('Not found')
    })
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` })
    })
  })
}

class CDPClient {
  constructor(ws) {
    this.ws = ws
    this.id = 0
    this.pending = new Map()
    this.listeners = new Map()
    ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(String(evt.data))
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params)
      }
    })
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, [])
    this.listeners.get(method).push(fn)
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id
      this.pending.set(id, { resolve, reject })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }
}

async function launchBrowser() {
  const bin = findChromeBinary()
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wc-render-chrome-'))
  const proc = spawn(
    bin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  )

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = ''
    const timer = setTimeout(() => reject(new Error('Chrome launch timeout: ' + stderr)), 20000)
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (m) {
        clearTimeout(timer)
        resolve(m[1])
      }
    })
    proc.on('exit', (code) => {
      clearTimeout(timer)
      reject(new Error(`Chrome exited early (${code}): ${stderr}`))
    })
  })

  const debugPort = new URL(wsUrl).port
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0]
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl)
  await new Promise((res, rej) => {
    ws.addEventListener('open', res)
    ws.addEventListener('error', rej)
  })

  return {
    cdp: new CDPClient(ws),
    close: () => {
      try { ws.close() } catch {}
      try { proc.kill('SIGKILL') } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 }) } catch {}
    },
  }
}

async function bundleSlide(slidePath) {
  const entryCode = `
    import React from 'react';
    import { createRoot } from 'react-dom/client';
    import * as Mod from ${JSON.stringify(slidePath)};
    const Slide = Mod.default;
    if (typeof Slide !== 'function') throw new Error('Slide must export a default React component');
    const canvas = Mod.previewCanvas || { width: 1080, height: 1350 };
    const stillTime = Mod.motionSpec?.stillTimeSec ?? Mod.stillAt;
    window.__SLIDE_CANVAS__ = canvas;
    const root = createRoot(document.getElementById('root'));
    root.render(React.createElement(Slide, stillTime !== undefined ? { t: stillTime } : {}));
  `
  const result = await esbuild.build({
    stdin: {
      contents: entryCode,
      resolveDir: path.dirname(slidePath),
      loader: 'tsx',
    },
    bundle: true,
    format: 'iife',
    write: false,
    outdir: 'virtual',
    jsx: 'automatic',
    nodePaths: [path.join(ROOT, 'node_modules')],
    define: { 'process.env.NODE_ENV': '"production"' },
    logOverride: { 'import-is-undefined': 'silent' },
  })
  let js = ''
  let css = ''
  for (const out of result.outputFiles) {
    if (out.path.endsWith('.css')) css += out.text + '\n'
    else if (out.path.endsWith('.js')) js += out.text + '\n'
  }
  return { js, css }
}

const slideFiles = fs.readdirSync(slidesDir)
  .filter((f) => f.endsWith('.tsx'))
  .sort()
  .map((f) => path.join(slidesDir, f))

if (slideFiles.length === 0) {
  console.error(`No .tsx slide files found in ${slidesDir}`)
  process.exit(1)
}

const fontCache = loadFontCache()
const serveRoots = [slidesDir, path.dirname(slidesDir), path.dirname(path.dirname(slidesDir))]
const { server, baseUrl } = await startStaticServer(serveRoots)
const browser = await launchBrowser()

let cacheHits = 0
let blockedOffline = 0

try {
  await browser.cdp.send('Page.enable')

  if (fontCache.size > 0 || offlineOnly) {
    await browser.cdp.send('Fetch.enable', {
      patterns: [{ urlPattern: 'https://*' }, { urlPattern: 'http://*' }],
    })
    browser.cdp.on('Fetch.requestPaused', async (evt) => {
      const reqUrl = evt.request.url
      if (reqUrl.startsWith(baseUrl)) {
        await browser.cdp.send('Fetch.continueRequest', { requestId: evt.requestId }).catch(() => {})
        return
      }
      if (fontCache.has(reqUrl)) {
        const localFile = fontCache.get(reqUrl)
        const ext = path.extname(localFile).toLowerCase()
        const body = fs.readFileSync(localFile).toString('base64')
        cacheHits++
        await browser.cdp.send('Fetch.fulfillRequest', {
          requestId: evt.requestId,
          responseCode: 200,
          responseHeaders: [
            { name: 'Content-Type', value: MIME[ext] || 'font/woff2' },
            { name: 'Access-Control-Allow-Origin', value: '*' },
            { name: 'Cache-Control', value: 'public, max-age=31536000' },
          ],
          body,
        }).catch(() => {})
        return
      }
      if (offlineOnly) {
        blockedOffline++
        await browser.cdp.send('Fetch.failRequest', {
          requestId: evt.requestId,
          errorReason: 'InternetDisconnected',
        }).catch(() => {})
        return
      }
      await browser.cdp.send('Fetch.continueRequest', { requestId: evt.requestId }).catch(() => {})
    })
  }

  for (const slidePath of slideFiles) {
    const slug = path.basename(slidePath, '.tsx')
    const { js, css } = await bundleSlide(slidePath)
    virtualFiles.set(`/__bundle_${slug}.js`, { type: 'application/javascript; charset=utf-8', body: js })
    virtualFiles.set(`/__page_${slug}.html`, {
      type: 'text/html; charset=utf-8',
      body: `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;}${css}</style></head><body><div id="root"></div><script src="/__bundle_${slug}.js"></script></body></html>`,
    })

    await browser.cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1080,
      height: 1350,
      deviceScaleFactor: 1,
      mobile: false,
    })

    await browser.cdp.send('Page.navigate', { url: `${baseUrl}/__page_${slug}.html` })
    await new Promise((r) => setTimeout(r, 350))

    const evalRes = await browser.cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const waitReady = async () => {
          for (let i = 0; i < 40 && !window.__SLIDE_CANVAS__; i++) await new Promise(r => setTimeout(r, 50));
        };
        await waitReady();
        await document.fonts.ready;
        const imgs = Array.from(document.images);
        await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const brokenImages = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'));
        const loadedFonts = [...new Set(Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family + ':' + f.weight))];
        return JSON.stringify({ canvas: window.__SLIDE_CANVAS__ || { width: 1080, height: 1350 }, brokenImages, loadedFonts });
      })()`,
      awaitPromise: true,
      returnByValue: true,
    })

    const { canvas, brokenImages, loadedFonts } = JSON.parse(evalRes.result.value)
    const width = Number(canvas.width) || 1080
    const height = Number(canvas.height) || 1350

    await browser.cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await new Promise((r) => setTimeout(r, 120))

    const shot = await browser.cdp.send('Page.captureScreenshot', { format: 'png' })
    const outPng = path.join(outDir, `${slug}.png`)
    fs.writeFileSync(outPng, Buffer.from(shot.data, 'base64'))

    const warn = brokenImages.length ? ` [broken images: ${brokenImages.join(', ')}]` : ''
    console.log(`Rendered ${slug}.png (${width}x${height}) | fonts: ${loadedFonts.length ? loadedFonts.join(', ') : 'system'}${warn}`)
  }

  if (fontCache.size > 0 || offlineOnly) {
    console.log(`Font cache summary: ${cacheHits} cache hit(s), ${blockedOffline} blocked offline request(s).`)
  }
} finally {
  browser.close()
  server.close()
}
