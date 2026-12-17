import type { LocaleCode } from '../i18n/locales'
import type { Product } from './seedProducts'

export type FeaturedDetail = {
  /** Stable match — id and/or name fragment */
  ids?: string[]
  nameIncludes: string[]
  features: Record<'en' | 'zh-CN' | 'zh-TW' | 'ms', string[]>
  story: Record<'en' | 'zh-CN' | 'zh-TW' | 'ms', string>
  care: Record<'en' | 'zh-CN' | 'zh-TW' | 'ms', string>
  specs: Record<'en' | 'zh-CN' | 'zh-TW' | 'ms', string[]>
}

/**
 * Hand-curated PDP copy for a few hero SKUs (original SIREN text — not scraped).
 * Structure inspired by boutique PDPs: bullets + story + care + specs.
 */
export const FEATURED_DETAILS: FeaturedDetail[] = [
  {
    ids: ['2550'],
    nameIncludes: ['FEE ET MOI Sexy Lace Sleepwear (Black)'],
    features: {
      en: [
        'Sheer lace that reads expensive on skin',
        'Soft stretch for all-night wear',
        'Black edit — private, camera-ready silhouette',
        'Pairs with stockings or bare legs',
        'Discreet fold-flat packaging',
      ],
      'zh-CN': [
        '薄纱蕾丝，贴肤显贵气',
        '微弹面料，整夜舒适',
        '黑色剪裁，私密又上镜',
        '可配丝袜或裸腿',
        '可折叠，隐私包装',
      ],
      'zh-TW': [
        '薄紗蕾絲，貼膚顯貴氣',
        '微彈面料，整夜舒適',
        '黑色剪裁，私密又上鏡',
        '可配絲襪或裸腿',
        '可折疊，隱私包裝',
      ],
      ms: [
        'Renda nipis yang nampak mewah pada kulit',
        'Bahan lembut elastik untuk dipakai lama',
        'Edit hitam — siluet peribadi & photogenic',
        'Sesuai dengan stoking atau kaki telanjang',
        'Pembungkusan diskret, mudah dilipat',
      ],
    },
    story: {
      en: 'A black lace sleepwear piece for slow evenings — sheer enough to feel intentional, soft enough to forget you’re dressed. Boutique silhouette, quiet packaging.',
      'zh-CN': '黑色蕾丝睡裙，适合慢下来的夜晚——薄得有心意，软得让人忘记还穿着。精品剪裁，安静包装。',
      'zh-TW': '黑色蕾絲睡裙，適合慢下來的夜晚——薄得有心意，軟得讓人忘記還穿著。精品剪裁，安靜包裝。',
      ms: 'Sleepwear renda hitam untuk malam yang perlahan — cukup nipis untuk niat, cukup lembut untuk dilupa. Siluet butik, pembungkusan senyap.',
    },
    care: {
      en: 'Hand wash cold. Do not bleach. Lay flat to dry. Store folded away from direct sun.',
      'zh-CN': '冷水手洗。不可漂白。平铺阴干。折叠存放，避免暴晒。',
      'zh-TW': '冷水手洗。不可漂白。平鋪陰乾。折疊存放，避免暴晒。',
      ms: 'Basuh tangan dengan air sejuk. Jangan bleach. Keringkan rata. Simpan terlipat, elak matahari langsung.',
    },
    specs: {
      en: ['Category: Lingerie', 'Colour: Black', 'Material: Lace / soft stretch', 'Packaging: Discreet'],
      'zh-CN': ['分类：内衣', '颜色：黑色', '材质：蕾丝 / 微弹', '包装：隐私'],
      'zh-TW': ['分類：內衣', '顏色：黑色', '材質：蕾絲 / 微彈', '包裝：隱私'],
      ms: ['Kategori: Lingerie', 'Warna: Hitam', 'Bahan: Renda / stretch lembut', 'Pembungkusan: Diskret'],
    },
  },
  {
    ids: ['2582'],
    nameIncludes: ['Vermeer Vibrating Wand Massager'],
    features: {
      en: [
        'Rechargeable wand — no battery hunt',
        'Broad head for deep, diffuse pleasure',
        'Multiple intensity moods',
        'Soft-touch body, easy to hold',
        'Quiet enough for late nights',
      ],
      'zh-CN': [
        '充电款，告别换电池',
        '大头设计，深层舒缓',
        '多档强度可调',
        '亲肤手感，握持稳',
        '低噪，适合夜深时分',
      ],
      'zh-TW': [
        '充電款，告別換電池',
        '大頭設計，深層舒緩',
        '多檔強度可調',
        '親膚手感，握持穩',
        '低噪，適合夜深時分',
      ],
      ms: [
        'Boleh cas — tak perlu cari bateri',
        'Kepala lebar untuk keseronokan mendalam',
        'Pelbagai tahap intensiti',
        'Badan lembut, mudah digenggam',
        'Senyap cukup untuk malam lewat',
      ],
    },
    story: {
      en: 'A Pretty Love wand built for unhurried sessions — broad tip, steady power, chargeable so it’s ready when you are. Curated for her side of the boutique.',
      'zh-CN': 'Pretty Love 充电 AV 棒，适合不赶时间的夜晚——大头、稳力、插电即充。为「她的」精选。',
      'zh-TW': 'Pretty Love 充電 AV 棒，適合不趕時間的夜晚——大頭、穩力、插電即充。為「她的」精選。',
      ms: 'Wand Pretty Love untuk sesi tanpa tergesa — hujung lebar, kuasa stabil, boleh cas. Dikurator untuk sisi For Her.',
    },
    care: {
      en: 'Wipe with toy cleaner or mild soap and water. Air dry. Do not submerge the charge port. Store in a soft pouch.',
      'zh-CN': '用玩具清洁剂或温和皂液擦拭。阴干。充电口勿浸水。软袋收纳。',
      'zh-TW': '用玩具清潔劑或溫和皂液擦拭。陰乾。充電口勿浸水。軟袋收納。',
      ms: 'Lap dengan pencuci mainan atau sabun lembut. Keringkan udara. Jangan rendam port cas. Simpan dalam pouch lembut.',
    },
    specs: {
      en: ['Category: For Her', 'Power: Rechargeable', 'Colour: Purple', 'Use: External'],
      'zh-CN': ['分类：她的', '供电：充电', '颜色：紫色', '用途：外用'],
      'zh-TW': ['分類：她的', '供電：充電', '顏色：紫色', '用途：外用'],
      ms: ['Kategori: Untuk Dia', 'Kuasa: Boleh cas', 'Warna: Ungu', 'Guna: Luaran'],
    },
  },
  {
    nameIncludes: ['Kitty Ultra-Simulation', '3-Dimensional Vagina Masturbation Cup'],
    features: {
      en: [
        'Ultra-soft TPE tunnel with 3D texture',
        'Compact cup — travel-friendly size',
        'Gold finish, discreet on the shelf',
        'Easy open / easy rinse design',
        'Private box in, quiet box out',
      ],
      'zh-CN': [
        '超软 TPE，三维内壁纹理',
        '杯型紧凑，便于收纳出行',
        '金色外观，货架上不扎眼',
        '易开易冲，清洁省事',
        '进店隐私盒，出货安静箱',
      ],
      'zh-TW': [
        '超軟 TPE，三維內壁紋理',
        '杯型緊湊，便於收納出行',
        '金色外觀，貨架上不扎眼',
        '易開易沖，清潔省事',
        '進店隱私盒，出貨安靜箱',
      ],
      ms: [
        'Terowong TPE sangat lembut dengan tekstur 3D',
        'Cawan padat — mudah dibawa',
        'Kemasan emas, diskret di rak',
        'Mudah buka / mudah bilas',
        'Kotak peribadi masuk, kotak senyap keluar',
      ],
    },
    story: {
      en: 'A Pretty Love cup for private sessions — soft simulation tunnel, compact gold shell, built to rinse and put away without drama.',
      'zh-CN': 'Pretty Love 男用杯，私密时段用——柔软仿真通道、金色紧凑外壳，冲净收起不费事。',
      'zh-TW': 'Pretty Love 男用杯，私密時段用——柔軟仿真通道、金色緊湊外殼，沖淨收起不費事。',
      ms: 'Cawan Pretty Love untuk sesi peribadi — terowong lembut, cangkerang emas padat, mudah dibilas dan disimpan.',
    },
    care: {
      en: 'Rinse with warm water and toy cleaner after use. Pat dry. Light renewal powder if needed. Keep away from heat and sharp objects.',
      'zh-CN': '用后温水与玩具清洁剂冲洗。拍干。可酌情用护理粉。远离高温与尖锐物。',
      'zh-TW': '用後溫水與玩具清潔劑沖洗。拍乾。可酌情用護理粉。遠離高溫與尖銳物。',
      ms: 'Bilas air suam + pencuci mainan selepas guna. Lap kering. Bedak penjagaan jika perlu. Elak haba & objek tajam.',
    },
    specs: {
      en: ['Category: For Him', 'Material: Soft TPE', 'Colour: Gold', 'Care: Rinse & dry'],
      'zh-CN': ['分类：他的', '材质：柔软 TPE', '颜色：金色', '护理：冲洗晾干'],
      'zh-TW': ['分類：他的', '材質：柔軟 TPE', '顏色：金色', '護理：沖洗晾乾'],
      ms: ['Kategori: Untuk Dia (L)', 'Bahan: TPE lembut', 'Warna: Emas', 'Jaga: Bilas & kering'],
    },
  },
  {
    ids: ['3732'],
    nameIncludes: ['Toughage Swing Chair Bed'],
    features: {
      en: [
        'Chair-to-bed swing furniture for couples',
        'Adjustable straps for position play',
        'Sturdy frame — built for adult load',
        'Folds down when the night is over',
        'Discreet shipping carton',
      ],
      'zh-CN': [
        '椅床两用情侣秋千家具',
        '绑带可调，方便体位变化',
        '稳固框架，承重按成人使用设计',
        '用完可收折',
        '纸箱隐私发货',
      ],
      'zh-TW': [
        '椅床兩用情侶鞦韆家具',
        '綁帶可調，方便體位變化',
        '穩固框架，承重按成人使用設計',
        '用完可收折',
        '紙箱隱私出貨',
      ],
      ms: [
        'Perabot swing kerusi-ke-katil untuk pasangan',
        'Tali boleh laras untuk permainan posisi',
        'Bingkai kukuh — untuk beban dewasa',
        'Boleh dilipat selepas digunakan',
        'Karton penghantaran diskret',
      ],
    },
    story: {
      en: 'Toughage swing furniture for couples who want gravity to help — chair and bed moods, adjustable straps, put away when guests are coming.',
      'zh-CN': 'Toughage 情侣秋千家具——椅/床两种姿态、绑带可调；客人来之前收起来即可。',
      'zh-TW': 'Toughage 情侶鞦韆家具——椅/床兩種姿態、綁帶可調；客人來之前收起來即可。',
      ms: 'Perabot swing Toughage untuk pasangan yang mahu graviti bantu — mod kerusi & katil, tali laras, simpan bila tetamu datang.',
    },
    care: {
      en: 'Wipe frame with a damp cloth. Spot-clean straps. Check bolts before each use. Store dry and folded.',
      'zh-CN': '框架用湿布擦拭。绑带局部清洁。每次使用前检查螺丝。干燥折叠存放。',
      'zh-TW': '框架用濕布擦拭。綁帶局部清潔。每次使用前檢查螺絲。乾燥折疊存放。',
      ms: 'Lap bingkai dengan kain lembap. Bersih tali setempat. Semak skru sebelum setiap guna. Simpan kering & terlipat.',
    },
    specs: {
      en: ['Category: BDSM / furniture', 'Type: Swing chair-bed', 'Brand: Toughage', 'Note: Adult assembly'],
      'zh-CN': ['分类：BDSM / 家具', '类型：椅床秋千', '品牌：Toughage', '备注：成人组装'],
      'zh-TW': ['分類：BDSM / 家具', '類型：椅床鞦韆', '品牌：Toughage', '備註：成人組裝'],
      ms: ['Kategori: BDSM / perabot', 'Jenis: Swing kerusi-katil', 'Jenama: Toughage', 'Nota: Pemasangan dewasa'],
    },
  },
]

type DetailLocale = 'en' | 'zh-CN' | 'zh-TW' | 'ms'

function pickLocale(locale: LocaleCode): DetailLocale {
  if (locale === 'zh-CN' || locale === 'zh-TW' || locale === 'ms') return locale
  return 'en'
}

export function findFeaturedDetail(product: Product): FeaturedDetail | null {
  const name = product.name || ''
  const id = String(product.id || '')
  for (const row of FEATURED_DETAILS) {
    if (row.ids?.some((x) => x === id)) return row
    if (row.nameIncludes.some((frag) => name.includes(frag))) return row
  }
  return null
}

export function featuredCopy(detail: FeaturedDetail, locale: LocaleCode) {
  const loc = pickLocale(locale)
  return {
    features: detail.features[loc] || detail.features.en,
    story: detail.story[loc] || detail.story.en,
    care: detail.care[loc] || detail.care.en,
    specs: detail.specs[loc] || detail.specs.en,
  }
}
