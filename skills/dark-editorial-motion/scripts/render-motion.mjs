#!/usr/bin/env node
/**
 * Deterministic offline TSX -> 30fps H.264 MP4 + settled PNG renderer.
 * Uses local esbuild, headless Chromium CDP, and ffmpeg (zero external browser deps).
 *
 * Usage:
 *   node scripts/render-motion.mjs <slides-dir> [-o <out-dir>] [--fps 30]
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import os from "node:os";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
  console.log("Usage: node render-motion.mjs <slides-dir> [-o <out-dir>] [--fps <n>]");
  process.exit(0);
}

let slidesDir = "";
let outDir = "";
let overrideFps = 0;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "-o" || args[i] === "--out") {
    outDir = args[++i];
  } else if (args[i] === "--fps") {
    overrideFps = Number(args[++i]);
  } else if (!args[i].startsWith("-")) {
    slidesDir = args[i];
  }
}

slidesDir = path.resolve(slidesDir);
outDir = outDir ? path.resolve(outDir) : slidesDir;
fs.mkdirSync(outDir, { recursive: true });

// Locate esbuild and React from nearest node_modules or cwd
function resolveModule(pkg) {
  const candidates = [
    process.cwd(),
    path.join(process.cwd(), "runner"),
    path.join(process.cwd(), "cli"),
    slidesDir,
  ];
  for (const dir of candidates) {
    try {
      const req = createRequire(path.join(dir, "package.json"));
      return req.resolve(pkg);
    } catch {}
  }
  throw new Error(`Could not resolve module "${pkg}" from workspace node_modules.`);
}

const esbuild = createRequire(import.meta.url)(resolveModule("esbuild"));
const reactDir = path.dirname(resolveModule("react"));
const reactDomDir = path.dirname(resolveModule("react-dom"));

function findChromeBinary() {
  const home = os.homedir();
  const candidates = [
    ...(process.env.CHROME ? [process.env.CHROME] : []),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    path.join(home, ".cache/hyperframes/chrome/chrome-headless-shell"),
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  const pwDir = path.join(home, "Library/Caches/ms-playwright");
  if (fs.existsSync(pwDir)) {
    for (const entry of fs.readdirSync(pwDir).sort().reverse()) {
      if (entry.startsWith("chromium_headless_shell-")) {
        for (const arch of ["chrome-headless-shell-mac-arm64", "chrome-headless-shell-mac-x64"]) {
          candidates.push(path.join(pwDir, entry, arch, "chrome-headless-shell"));
        }
      }
    }
  }
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error("No Chromium/Chrome binary found for headless rendering.");
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

const virtualFiles = new Map();

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      if (virtualFiles.has(urlPath)) {
        const entry = virtualFiles.get(urlPath);
        res.writeHead(200, { "Content-Type": entry.type });
        res.end(entry.body);
        return;
      }
      const cleanRel = urlPath.replace(/^\/+/, "");
      const filePath = path.join(rootDir, cleanRel);
      if (filePath.startsWith(rootDir) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
      res.writeHead(404);
      res.end("Not found");
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener("message", (evt) => {
      const msg = JSON.parse(String(evt.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function launchBrowser() {
  const bin = findChromeBinary();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "dem-chrome-"));
  const proc = spawn(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      "--remote-debugging-port=0",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = "";
    const timer = setTimeout(() => reject(new Error("Chrome launch timeout: " + stderr)), 15000);
    proc.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}): ${stderr}`));
    });
  });

  const debugPort = new URL(wsUrl).port;
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res);
    ws.addEventListener("error", rej);
  });

  return {
    cdp: new CDPClient(ws),
    close: () => {
      ws.close();
      proc.kill("SIGKILL");
      try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 }); } catch {}
    },
  };
}

async function bundleSlide(slidePath) {
  const entryCode = `
    import React from "react";
    import { createRoot } from "react-dom/client";
    import Slide, { previewCanvas, motionSpec } from ${JSON.stringify(slidePath)};
    window.__SLIDE_META__ = {
      canvas: previewCanvas || { width: 1080, height: 1350 },
      motion: motionSpec || { durationSec: 6.5, fps: 30, stillTimeSec: 5.5 }
    };
    const root = createRoot(document.getElementById("root"));
    window.__setSlideTime = (t) => {
      window.__SLIDE_TIME__ = t;
      root.render(React.createElement(Slide, { t }));
    };
    window.__setSlideTime(0);
  `;
  const result = await esbuild.build({
    stdin: {
      contents: entryCode,
      resolveDir: path.dirname(slidePath),
      loader: "tsx",
    },
    bundle: true,
    format: "iife",
    write: false,
    jsx: "automatic",
    nodePaths: [path.dirname(reactDir), path.dirname(reactDomDir)],
    define: { "process.env.NODE_ENV": '"production"' },
  });
  return result.outputFiles[0].text;
}

async function renderSlide(slidePath, cdp, baseUrl) {
  const slug = path.basename(slidePath, ".tsx");
  const bundleJs = await bundleSlide(slidePath);
  virtualFiles.set(`/__bundle_${slug}.js`, { type: "application/javascript; charset=utf-8", body: bundleJs });
  virtualFiles.set(`/__page_${slug}.html`, {
    type: "text/html; charset=utf-8",
    body: `<!doctype html><html><head><meta charset="utf-8"></head><body><div id="root"></div><script src="/__bundle_${slug}.js"></script></body></html>`,
  });

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1080,
    height: 1350,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: `${baseUrl}/__page_${slug}.html?t=0` });
  await new Promise((r) => setTimeout(r, 450));

  const metaRes = await cdp.send("Runtime.evaluate", {
    expression: `(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
      const loaded = Array.from(document.fonts).filter(f => f.status === "loaded").map(f => f.family + ":" + f.weight);
      return JSON.stringify({ meta: window.__SLIDE_META__, loadedFonts: [...new Set(loaded)] });
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });

  const { meta, loadedFonts } = JSON.parse(metaRes.result.value);
  const { width, height } = meta.canvas;
  const fps = overrideFps || meta.motion.fps || 30;
  const durationSec = meta.motion.durationSec || 6.5;
  const stillTimeSec = meta.motion.stillTimeSec ?? durationSec * 0.85;
  const totalFrames = Math.round(durationSec * fps);

  if (width !== 1080 || height !== 1350) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
  }

  // 1. Capture settled PNG still
  await cdp.send("Runtime.evaluate", {
    expression: `new Promise(r => { window.__setSlideTime && window.__setSlideTime(${stillTimeSec}); requestAnimationFrame(() => requestAnimationFrame(r)); })`,
    awaitPromise: true,
  });
  const stillShot = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pngPath = path.join(outDir, `${slug}.png`);
  fs.writeFileSync(pngPath, Buffer.from(stillShot.data, "base64"));

  // 2. Render deterministic MP4 via ffmpeg stdin pipe
  const mp4Path = path.join(outDir, `${slug}.mp4`);
  const ff = spawn(
    "ffmpeg",
    [
      "-y",
      "-f", "image2pipe",
      "-vcodec", "mjpeg",
      "-r", String(fps),
      "-i", "-",
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-crf", "17",
      "-preset", "medium",
      "-movflags", "+faststart",
      mp4Path,
    ],
    { stdio: ["pipe", "ignore", "pipe"] }
  );

  let ffErr = "";
  ff.stderr.on("data", (d) => (ffErr += d.toString()));

  for (let f = 0; f < totalFrames; f++) {
    const t = f / fps;
    await cdp.send("Runtime.evaluate", {
      expression: `new Promise(r => { window.__setSlideTime && window.__setSlideTime(${t.toFixed(4)}); requestAnimationFrame(() => requestAnimationFrame(r)); })`,
      awaitPromise: true,
    });
    const frame = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 94 });
    const buf = Buffer.from(frame.data, "base64");
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
  }
  ff.stdin.end();

  await new Promise((resolve, reject) => {
    ff.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg failed (${code}): ${ffErr.slice(-500)}`));
    });
  });

  console.log(`Rendered ${slug}: ${totalFrames} frames @ ${fps}fps (${durationSec}s) | fonts: ${loadedFonts.join(", ")}`);
}

const slideFiles = fs
  .readdirSync(slidesDir)
  .filter((f) => f.endsWith(".tsx"))
  .sort()
  .map((f) => path.join(slidesDir, f));

if (slideFiles.length === 0) {
  console.error("No .tsx slide files found in", slidesDir);
  process.exit(1);
}

const { server, baseUrl } = await startStaticServer(slidesDir);
const browser = await launchBrowser();
try {
  await browser.cdp.send("Page.enable");
  const fontCacheDir = [path.join(process.cwd(), ".font-cache"), path.resolve(slidesDir, "../../../.font-cache")]
    .find((d) => fs.existsSync(path.join(d, "manifest.json")));
  if (fontCacheDir) {
    const manifest = JSON.parse(fs.readFileSync(path.join(fontCacheDir, "manifest.json"), "utf8"));
    await browser.cdp.send("Fetch.enable", { patterns: [{ urlPattern: "https://*" }] });
    browser.cdp.on("Fetch.requestPaused", async (evt) => {
      const localName = manifest[evt.request.url];
      if (localName && fs.existsSync(path.join(fontCacheDir, localName))) {
        const body = fs.readFileSync(path.join(fontCacheDir, localName)).toString("base64");
        await browser.cdp.send("Fetch.fulfillRequest", {
          requestId: evt.requestId,
          responseCode: 200,
          responseHeaders: [
            { name: "Content-Type", value: MIME[path.extname(localName).toLowerCase()] || "font/woff2" },
            { name: "Access-Control-Allow-Origin", value: "*" },
          ],
          body,
        }).catch(() => {});
      } else {
        await browser.cdp.send("Fetch.continueRequest", { requestId: evt.requestId }).catch(() => {});
      }
    });
  }
  for (const file of slideFiles) {
    await renderSlide(file, browser.cdp, baseUrl);
  }
} finally {
  browser.close();
  server.close();
}
