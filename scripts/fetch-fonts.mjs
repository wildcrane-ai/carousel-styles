#!/usr/bin/env node
/**
 * Download open-source CDN fonts referenced by skills/ into gitignored `.font-cache/`
 * for deterministic offline rendering with `npm run render`, without mutating tracked files.
 *
 * Usage:
 *   npm run fetch-fonts
 *   npm run fetch-fonts -- --skill kanso-editorial
 */
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SKILLS_DIR = path.join(ROOT, 'skills')
const CACHE_DIR = path.join(ROOT, '.font-cache')
const MANIFEST_PATH = path.join(CACHE_DIR, 'manifest.json')

const args = process.argv.slice(2)
if (args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node scripts/fetch-fonts.mjs [--skill <name>]')
  process.exit(0)
}

let skillFilter = null
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--skill') skillFilter = args[++i]
}

const FONT_URL_RE = /https:\/\/[^'"\s)]+\.(?:woff2?|otf|ttf)(?:\?[^'"\s)]*)?/gi

function walk(dir) {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (/\.(?:css|tsx?)$/i.test(entry.name)) out.push(full)
  }
  return out
}

const skillNames = skillFilter
  ? [skillFilter]
  : fs.readdirSync(SKILLS_DIR).filter((d) => fs.statSync(path.join(SKILLS_DIR, d)).isDirectory()).sort()

const urls = new Set()
for (const name of skillNames) {
  const primDir = path.join(SKILLS_DIR, name, 'primitives')
  if (!fs.existsSync(primDir)) {
    if (skillFilter) {
      console.error(`Skill not found or has no primitives/: ${name}`)
      process.exit(1)
    }
    continue
  }
  for (const file of walk(primDir)) {
    const text = fs.readFileSync(file, 'utf8')
    for (const m of text.matchAll(FONT_URL_RE)) {
      urls.add(m[0])
    }
  }
}

fs.mkdirSync(CACHE_DIR, { recursive: true })
const manifest = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  : {}

const urlList = [...urls].sort()
if (urlList.length === 0) {
  console.log(skillFilter ? `Skill "${skillFilter}" uses system fonts only (0 CDN fonts to fetch).` : 'No CDN fonts found.')
  process.exit(0)
}

let fetched = 0
let cached = 0
const concurrency = 6
let idx = 0

async function worker() {
  while (idx < urlList.length) {
    const url = urlList[idx++]
    const hash = createHash('sha256').update(url).digest('hex').slice(0, 12)
    const rawBase = path.basename(new URL(url).pathname).replace(/[^A-Za-z0-9._-]/g, '_')
    const localName = `${hash}-${rawBase}`
    const localPath = path.join(CACHE_DIR, localName)
    if (fs.existsSync(localPath) && fs.statSync(localPath).size > 0) {
      manifest[url] = localName
      cached++
      continue
    }
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error(`Failed to download ${url}: HTTP ${res.status}`)
    }
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(localPath, buf)
    manifest[url] = localName
    fetched++
    console.log(`  fetched ${rawBase} (${(buf.length / 1024).toFixed(0)} KB)`)
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, urlList.length) }, worker))
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Font cache ready in .font-cache/: ${fetched} downloaded, ${cached} already cached (${urlList.length} total).`)
