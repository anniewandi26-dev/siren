/**
 * Scrape all products from mixsextoy.com into public/data/products.json
 * Usage: npm run scrape
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_PUBLIC = path.join(ROOT, 'public', 'data', 'products.json')
const OUT_SRC = path.join(ROOT, 'src', 'data', 'products.json')
const BASE =
  'https://www.mixsextoy.com/index.php?route=product/search&search=&limit=100&page='

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function parsePrice(text) {
  if (!text) return null
  const m = String(text).replace(/,/g, '').match(/([\d]+(?:\.\d{1,2})?)/)
  return m ? Number(m[1]) : null
}

function upgradeImage(url) {
  if (!url || url.startsWith('data:')) return null
  return url
    .replace(/&amp;/g, '&')
    .replace(/-\d+x\d+(\.(webp|jpg|jpeg|png))/i, '-500x500$1')
}

function guessCategory(name, url, image) {
  const s = `${name} ${url} ${image}`.toLowerCase()
  if (/lingerie|bodysuit|bikini|stocking|panties|cosplay|bunny|mesh|sleepwear|wear/.test(s))
    return 'Lingerie'
  if (/lubricant|lube/.test(s)) return 'Lubricant'
  if (/bdsm|bondage|candle|whip|collar|handcuff/.test(s)) return 'BDSM'
  if (/dildo|vibrator|wand|egg|g-spot|clit|wearable|orgasm/.test(s)) return 'For Her'
  if (/masturbat|vagina|doll|penis|ring|sleeve|delay|pump/.test(s)) return 'For Him'
  if (/anal|bead|plug/.test(s)) return 'Anal'
  if (/strap|couple/.test(s)) return 'Couples'
  return 'Essentials'
}

function pickImage(chunk) {
  const candidates = [
    ...chunk.matchAll(/(?:data-src|data-lazyload|data-original|src)=["']([^"']+)["']/gi),
  ].map((m) => m[1].replace(/&amp;/g, '&'))

  const real = candidates.find(
    (u) =>
      u &&
      !u.startsWith('data:') &&
      /\/image\//.test(u) &&
      !/logo|payment|banner|icon|sprite/i.test(u),
  )
  return upgradeImage(real || null)
}

function extractProducts(html) {
  const products = []
  const seen = new Set()

  const nameRe =
    /class="name"\s*>\s*<a\s+href="(https?:\/\/www\.mixsextoy\.com\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi
  let m
  while ((m = nameRe.exec(html))) {
    const url = m[1].replace(/&amp;/g, '&').split('?')[0]
    if (seen.has(url) || url.includes('route=')) continue
    const name = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    if (!name || name.length < 3) continue

    const start = Math.max(0, m.index - 3500)
    const chunk = html.slice(start, m.index + 1400)
    const image = pickImage(chunk)
    const priceNew = chunk.match(/class="price-new"[^>]*>([^<]+)/i)?.[1]
    const priceOld = chunk.match(/class="price-old"[^>]*>([^<]+)/i)?.[1]
    const pricePlain = chunk.match(/class="price"[^>]*>[\s\S]{0,160}?RM\s*([\d.,]+)/i)
    const priceText = priceNew
      ? priceNew.trim()
      : pricePlain
        ? `RM ${pricePlain[1]}`
        : null
    const idMatch = chunk.match(/product_id[=\"'\s]+(\d+)/i)
    const id = idMatch ? idMatch[1] : url

    seen.add(url)
    products.push({
      id: String(id),
      name,
      url,
      image,
      price: parsePrice(priceText),
      priceText,
      oldPrice: parsePrice(priceOld || ''),
      currency: 'MYR',
      source: 'mixsextoy',
    })
  }

  return products
}

function detectLastPage(html) {
  const pages = [...html.matchAll(/page=(\d+)/gi)].map((x) => Number(x[1]))
  return pages.length ? Math.max(...pages) : 1
}

async function fetchPage(page) {
  const res = await fetch(BASE + page, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} on page ${page}`)
  return res.text()
}

async function main() {
  console.log('Fetching page 1…')
  const firstHtml = await fetchPage(1)
  const last = detectLastPage(firstHtml)
  console.log(`Detected ~${last} pages`)

  const all = new Map()
  const add = (list) => {
    for (const p of list) {
      if (!all.has(p.url)) all.set(p.url, p)
    }
  }

  add(extractProducts(firstHtml))
  console.log(
    `Page 1: ${all.size} unique, with images: ${[...all.values()].filter((p) => p.image).length}`,
  )

  for (let page = 2; page <= last; page++) {
    await sleep(350)
    try {
      const html = await fetchPage(page)
      const before = all.size
      add(extractProducts(html))
      console.log(`Page ${page}/${last}: +${all.size - before} (total ${all.size})`)
    } catch (err) {
      console.error(`Page ${page} failed:`, err.message)
    }
  }

  const products = [...all.values()].map((p, i) => ({
    ...p,
    slug:
      String(p.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 80) || `product-${i}`,
    category: guessCategory(p.name, p.url, p.image || ''),
  }))

  const payload = {
    scrapedAt: new Date().toISOString(),
    source: 'https://www.mixsextoy.com/',
    count: products.length,
    products,
  }

  fs.mkdirSync(path.dirname(OUT_PUBLIC), { recursive: true })
  fs.mkdirSync(path.dirname(OUT_SRC), { recursive: true })
  const json = JSON.stringify(payload, null, 2)
  fs.writeFileSync(OUT_PUBLIC, json)
  fs.writeFileSync(OUT_SRC, json)
  console.log(
    `Wrote ${products.length} products (${products.filter((p) => p.image).length} with images)`,
  )
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
