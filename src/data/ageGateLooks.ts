import { assetUrl } from '../lib/assetUrl'

/** Uniform / lingerie looks for the 18+ gate — Western / European model casting */
export const AGE_GATE_LOOKS = [
  { name: 'Sexy Bunny Open Bust', image: '/images/looks/01.jpg' },
  { name: 'Academy Girl Lace Slip', image: '/images/looks/02.jpg' },
  { name: 'Secretary Sheer Dress', image: '/images/looks/03.jpg' },
  { name: 'Black Lace Slip Edit', image: '/images/looks/04.jpg' },
  { name: 'Schoolgirl Uniform Sheer', image: '/images/looks/05.jpg' },
  { name: 'Sweet Milk Tea Uniform', image: '/images/looks/06.jpg' },
  { name: 'Plunge Bodysuit', image: '/images/looks/07.jpg' },
  { name: 'Miss Bunny Dress Set', image: '/images/looks/08.jpg' },
].map((x) => ({ ...x, image: assetUrl(x.image) }))

/** Side products flanking the 18+ enter panel — real toy SKUs (not lingerie) */
export const AGE_SIDE_LOOKS = [
  {
    name: 'Wand Massager · For Her',
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Women/Wand-Massagers/6959532315905/out1-500x500.jpg',
  },
  {
    name: 'Masturbation Cup · For Him',
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Men/All-Masturbators/6959532317497/out1-500x500.jpg',
  },
].map((x) => ({ ...x, image: assetUrl(x.image) }))

/** 4 unique product shots for the age-gate banner (no overlap with AGE_GATE_LOOKS / sides) */
export const AGE_BANNER_LOOKS = [
  { name: 'Amber Bodysuit', image: '/images/western/w1.jpg' },
  { name: 'Coquette Mesh Night', image: '/images/western/w2.jpg' },
  { name: 'Western Tape Bodysuit', image: '/images/western/w3.jpg' },
  { name: 'Leopard Sheer Dress', image: '/images/western/w4.jpg' },
].map((x) => ({ ...x, image: assetUrl(x.image) }))

/** 5 catalog products after 18+ — real SKU photos, one full-screen slide at a time */
export const INTRO_FLASH_LOOKS = [
  {
    name: 'FEE ET MOI - Sexy Bunny Nurse Bodysuit (Black)',
    category: 'Lingerie',
    price: 83,
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/6976309827027/out1-500x500.jpg',
  },
  {
    name: 'MizzZee - HuanQu Warming Tongue Licking Thrusting Swing Vibrator Massager (Chargeable - Pink)',
    category: 'For Her',
    price: 95,
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Women/G-Spot-Vibrators/6976309821650/out1-500x500.jpg',
  },
  {
    name: 'BAILE - Sexy Lady Skirt Realistic Vagina Vibrating Masturbator',
    category: 'For Him',
    price: 135,
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Men/Realistic-Vagina/6959532317145/MIX1-500x500.jpg',
  },
  {
    name: 'MizzZee - LaLa Double Ended Wearing Pants (L:15cm - D:2cm)',
    category: 'Couples',
    price: 87,
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Couple/Strap-Ons/6937486633801/out1-500x500.jpg',
  },
  {
    name: 'MizzZee - Weapon Butt Plug Dual-Use Anal Vaginal (Transparent)',
    category: 'Anal',
    price: 69,
    image:
      'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/For-Women/Glass-Dildos/6937486633641/out1-500x500.jpg',
  },
].map((x) => ({ ...x, image: assetUrl(x.image) }))

/** Local Western-model image pool used to re-cast uniform / lingerie product cards */
export const WESTERN_MODEL_POOL = [
  '/images/looks/01.jpg',
  '/images/looks/02.jpg',
  '/images/looks/03.jpg',
  '/images/looks/04.jpg',
  '/images/looks/05.jpg',
  '/images/looks/06.jpg',
  '/images/looks/07.jpg',
  '/images/looks/08.jpg',
  '/images/western/w1.jpg',
  '/images/western/w2.jpg',
  '/images/western/w3.jpg',
  '/images/western/w4.jpg',
  '/images/western/w5.jpg',
  '/images/western/w6.jpg',
  '/images/western/w7.jpg',
  '/images/western/w8.jpg',
  '/images/western/w9.jpg',
].map((p) => assetUrl(p))

const UNIFORM_RE =
  /uniform|cosplay|bunny|nurse|maid|secretary|academy|school|cheer|qipao|swimsuit|lingerie|bodysuit|nightdress|mesh|lace|slip|sleepwear|bikini|stocking|panties|wear|coquette|sheer|dress/i

export function isUniformOrLingerieLook(product: {
  name: string
  category: string
  image?: string | null
}) {
  if (product.category === 'Lingerie') return true
  return UNIFORM_RE.test(`${product.name} ${product.image || ''}`)
}

function hashId(id: string) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return h
}

/** Swap catalog model shots to the Western casting pool for uniform/lingerie SKUs */
export function westernCastImage(product: {
  id: string
  name: string
  category: string
  image?: string | null
}) {
  if (!isUniformOrLingerieLook(product)) return assetUrl(product.image || null) || null
  const idx = hashId(String(product.id)) % WESTERN_MODEL_POOL.length
  return WESTERN_MODEL_POOL[idx]
}
