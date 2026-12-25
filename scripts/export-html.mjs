/**
 * Build one shareable SIREN.html (no ZIP):
 * - full app (18+, intro, shop sections, lottery, i18n, prizes…)
 * - local photos inlined as data URIs
 * - catalog photos keep https URLs (open online when viewing products)
 * - products JSON embedded (works on file://)
 */
import { execSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { basename, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const root = join(__dirname, '..')
const desktop = join(process.env.USERPROFILE || process.env.HOME || root, 'Desktop')
const outName = 'SIREN.html'
const outPath = join(desktop, outName)

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p, acc)
    else acc.push(p)
  }
  return acc
}

function toDataUri(filePath) {
  const ext = extname(filePath).toLowerCase()
  const mime = MIME[ext] || 'application/octet-stream'
  const buf = readFileSync(filePath)
  return `data:${mime};base64,${buf.toString('base64')}`
}

function productDedupeKey(name, url = '', id = '') {
  const bare = String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (bare.length >= 8) return `name:${bare}`
  if (url) return `url:${url.toLowerCase().split('?')[0]}`
  if (id) return `id:${id}`
  return `name:${bare}`
}

function score(p) {
  let s = 0
  if (p.image) s += 5
  if (p.price != null && p.price > 0) s += 2
  if (p.oldPrice != null && p.price != null && p.oldPrice > p.price) s += 1
  if (String(p.name || '').length > 8) s += 1
  return s
}

function dedupeProducts(list) {
  const byKey = new Map()
  const byId = new Set()
  const byUrl = new Set()
  const byImage = new Set()
  for (const p of list) {
    if (!p?.name?.trim() || !p.image) continue
    const id = String(p.id || '')
    const url = String(p.url || '').split('?')[0]
    const img = String(p.image || '').split('?')[0]
    const key = productDedupeKey(p.name, url, id)
    if (id && byId.has(id)) continue
    if (url && byUrl.has(url)) continue
    if (img && byImage.has(img)) continue
    const prev = byKey.get(key)
    if (!prev || score(p) > score(prev)) {
      if (prev) {
        byId.delete(String(prev.id || ''))
        if (prev.url) byUrl.delete(String(prev.url).split('?')[0])
        if (prev.image) byImage.delete(String(prev.image).split('?')[0])
      }
      byKey.set(key, p)
      if (id) byId.add(id)
      if (url) byUrl.add(url)
      if (img) byImage.add(img)
    }
  }
  return [...byKey.values()]
}

console.log('1/4 Collect local media…')
const imagesRoot = join(root, 'public', 'images')
const assets = {}
for (const file of walk(imagesRoot)) {
  const rel = '/' + relative(join(root, 'public'), file).replace(/\\/g, '/')
  assets[rel] = toDataUri(file)
  // also map without leading variants
}
console.log(`   ${Object.keys(assets).length} local files inlined`)

console.log('2/4 Dedupe catalog…')
const raw = JSON.parse(readFileSync(join(root, 'public', 'data', 'products.json'), 'utf8'))
const products = dedupeProducts(raw.products || [])
console.log(`   ${products.length} products (from ${(raw.products || []).length})`)

console.log('3/4 Vite single-file build…')
execSync('node ./node_modules/vite/bin/vite.js build --config vite.standalone.config.ts', {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' },
  shell: true,
})

const distHtml = join(root, 'dist-standalone', 'index.html')
if (!existsSync(distHtml)) {
  console.error('Build failed: dist-standalone/index.html missing')
  process.exit(1)
}

console.log('4/4 Embed data + write Desktop HTML…')
let html = readFileSync(distHtml, 'utf8')

const embed = `<script>
window.__SIREN_ASSETS__=${JSON.stringify(assets)};
window.__SIREN_PRODUCTS__=${JSON.stringify(products)};
</script>`

if (html.includes('<div id="root"></div>')) {
  html = html.replace('<div id="root"></div>', `${embed}\n    <div id="root"></div>`)
} else if (html.includes('<body>')) {
  html = html.replace('<body>', `<body>\n${embed}`)
} else {
  html = embed + html
}

// Friendlier title for the shareable file
html = html.replace(
  /<title>[^<]*<\/title>/,
  '<title>SIREN — 新版本 HTML 2026-12-25</title>',
)
html = html.replace(
  '<body>',
  `<body>
    <div id="siren-html-version" style="position:sticky;top:0;z-index:9999;padding:10px 14px;background:#c6a46a;color:#14110c;font:600 14px/1.4 sans-serif;text-align:center;">新版本 · 2026-12-25 · Safari 半透明 · 店铺主题文案</div>`,
)

if (!existsSync(desktop)) mkdirSync(desktop, { recursive: true })
writeFileSync(outPath, html, 'utf8')

const datedName = 'SIREN-新版本-2026-12-25.html'
const datedPath = join(desktop, datedName)
writeFileSync(datedPath, html, 'utf8')

const namedPath = join(desktop, 'SIREN情趣用品.html')
writeFileSync(namedPath, html, 'utf8')

// Also keep a copy in project for convenience
const projectCopy = join(root, outName)
writeFileSync(projectCopy, html, 'utf8')

const mb = (statSync(outPath).size / (1024 * 1024)).toFixed(2)
console.log(`\nDone.\n  Desktop: ${outPath}\n  Dated: ${datedPath}\n  Named: ${namedPath}\n  Size: ${mb} MB\n  Double-click to open. Product photos load from the web when online.`)
