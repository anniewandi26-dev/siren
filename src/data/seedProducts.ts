export type Product = {
  id: string
  name: string
  slug: string
  url?: string
  image: string | null
  price: number | null
  priceText?: string | null
  oldPrice?: number | null
  currency?: string
  category: string
  source?: string
  newArrival?: boolean
}

function slugify(name: string, fallback: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80) || fallback
  )
}

function guessCategory(name: string, url = '', image = '') {
  const s = `${name} ${url} ${image}`.toLowerCase()
  if (/lingerie|bodysuit|bikini|stocking|panties|cosplay|bunny|mesh|sleepwear|chemise|babydoll|bra |garter|corset|teddy|nightwear|uniform|secretary|schoolgirl|nurse/.test(s))
    return 'Lingerie'
  if (/lubricant|lube|warming gel|delay gel|pleasure gel/.test(s)) return 'Lubricant'
  if (/bdsm|bondage|candle|whip|collar|handcuff|paddle|restraint|nipple clamp|flogger/.test(s))
    return 'BDSM'
  if (/anal|bead|plug|prostate/.test(s)) return 'Anal'
  if (/strap|couple|remote.*pair|dual.*vibrator/.test(s)) return 'Couples'
  if (/dildo|vibrator|wand|egg|g-spot|clit|wearable|orgasm|rabbit|suction|rose toy|kegel/.test(s))
    return 'For Her'
  if (/masturbat|vagina|doll|penis|cock ring|sleeve|delay|pump|stroker|flesh/.test(s))
    return 'For Him'
  return 'Essentials'
}

/** Collapse color / pack variants so the same piece is not listed twice. */
export function productDedupeKey(name: string, url = '', id = '') {
  const bare = String(name || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*]/g, ' ')
    .replace(
      /\b(black|white|red|pink|purple|blue|green|nude|beige|wine|rose|gold|silver|grey|gray|brown|khaki|leopard|navy|ivory|hot pink|dark|light|color|colour)\b/gi,
      ' ',
    )
    .replace(/\b\d+(\.\d+)?\s?(ml|cm|mm|pcs?|pack|set|pcs)\b/gi, ' ')
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (bare.length >= 12) return `name:${bare}`
  if (url) return `url:${url.toLowerCase().split('?')[0]}`
  if (id) return `id:${id}`
  return `name:${bare || Math.random().toString(36)}`
}

function scoreProduct(p: Product) {
  let score = 0
  if (p.image) score += 5
  if (p.price != null && p.price > 0) score += 2
  if (p.oldPrice != null && p.price != null && p.oldPrice > p.price) score += 1
  if (p.name.length > 8) score += 1
  return score
}

function normalize(raw: Record<string, unknown>, index: number): Product {
  const name = String(raw.name || `Product ${index + 1}`)
  const url = String(raw.url || '')
  const image = (raw.image as string | null) || null
  const id = String(raw.id || url || index)
  const price =
    typeof raw.price === 'number'
      ? raw.price
      : Number(String(raw.priceText || '').replace(/[^\d.]/g, '')) || null

  const categoryRaw = String(raw.category || '').trim()
  const category =
    categoryRaw && categoryRaw !== 'All'
      ? categoryRaw
      : guessCategory(name, url, image || '')

  return {
    id,
    name,
    slug: String(raw.slug || slugify(name, `product-${index}`)),
    url,
    image,
    price,
    priceText: (raw.priceText as string) || (price != null ? `RM ${price.toFixed(2)}` : null),
    oldPrice: (raw.oldPrice as number | null) ?? null,
    currency: 'MYR',
    category,
    source: String(raw.source || 'mixsextoy'),
    newArrival: Boolean(raw.newArrival),
  }
}

/** Filter + dedupe: one product per visual title, prefer image + priced. */
export function filterUniqueProducts(list: Product[]): Product[] {
  const byKey = new Map<string, Product>()
  const byId = new Set<string>()
  const byUrl = new Set<string>()
  const byImage = new Set<string>()

  for (const p of list) {
    if (!p.name?.trim()) continue
    if (!p.image) continue

    const id = p.id
    const url = (p.url || '').split('?')[0]
    const img = p.image.split('?')[0]
    const key = productDedupeKey(p.name, url, id)

    if (id && byId.has(id)) continue
    if (url && byUrl.has(url)) continue
    if (img && byImage.has(img)) continue

    const prev = byKey.get(key)
    if (!prev || scoreProduct(p) > scoreProduct(prev)) {
      if (prev) {
        byId.delete(prev.id)
        if (prev.url) byUrl.delete(prev.url.split('?')[0])
        if (prev.image) byImage.delete(prev.image.split('?')[0])
      }
      byKey.set(key, p)
      if (id) byId.add(id)
      if (url) byUrl.add(url)
      if (img) byImage.add(img)
    }
  }

  return [...byKey.values()].sort((a, b) => {
    if (Boolean(a.newArrival) !== Boolean(b.newArrival)) return a.newArrival ? -1 : 1
    const cat = a.category.localeCompare(b.category)
    if (cat !== 0) return cat
    return (a.price ?? 9999) - (b.price ?? 9999)
  })
}

function fromRawList(list: unknown[]): Product[] {
  const normalized = list.map((p, i) => normalize(p as Record<string, unknown>, i))
  return filterUniqueProducts(normalized)
}

export async function loadProducts(): Promise<Product[]> {
  // Standalone HTML embed (file:// / shareable single file)
  if (typeof window !== 'undefined' && Array.isArray(window.__SIREN_PRODUCTS__) && window.__SIREN_PRODUCTS__.length) {
    return fromRawList(window.__SIREN_PRODUCTS__)
  }

  const base = import.meta.env.BASE_URL || '/'

  try {
    const res = await fetch(`${base}data/products.json`, { cache: 'no-store' })
    if (res.ok) {
      const data = (await res.json()) as { products?: unknown[] }
      if (Array.isArray(data.products) && data.products.length) {
        return fromRawList(data.products)
      }
    }
  } catch {
    // continue
  }

  try {
    const res = await fetch(`${base}data/products-page1.json`, { cache: 'no-store' })
    if (res.ok) {
      const list = (await res.json()) as unknown[]
      if (Array.isArray(list)) {
        return fromRawList(list)
      }
    }
  } catch {
    // empty
  }

  return []
}

export const CATEGORIES = [
  'All',
  'Lingerie',
  'For Her',
  'For Him',
  'Couples',
  'BDSM',
  'Lubricant',
  'Anal',
  'Essentials',
] as const

/** Shop scroll order — one block at a time */
export const SHOP_SECTIONS = [
  'Lingerie',
  'For Her',
  'For Him',
  'Couples',
  'BDSM',
  'Lubricant',
  'Anal',
  'Essentials',
] as const
