import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const path = join(__dirname, '../src/i18n/productTerms.ts')
const src = readFileSync(path, 'utf8')

const extra = [
  ['Male Delay', { 'zh-CN': '男用延时', 'zh-TW': '男用延時', ja: '男性用ディレイ', ko: '남성 지연', es: 'Retraso masculino', fr: 'Retard masculin', de: 'Männer Delay', it: 'Ritardo maschile', pt: 'Retardo masculino', 'pt-BR': 'Retardo masculino', ru: 'Мужская задержка', ms: 'Lelaki melambatkan', id: 'Delay pria', th: 'ชายดีเลย์', vi: 'Chậm xuất tinh nam', ar: 'تأخير رجالي' }],
  ['Wet Tissue', { 'zh-CN': '湿巾', 'zh-TW': '濕紙巾', ja: 'ウェットティッシュ', ko: '물티슈', es: 'Toallitas húmedas', fr: 'Lingettes', de: 'Feuchttücher', it: 'Salviette', pt: 'Lenços húmidos', 'pt-BR': 'Lenços umedecidos', ru: 'Влажные салфетки', ms: 'Tisu basah', id: 'Tisu basah', th: 'ทิชชู่เปียก', vi: 'Khăn ướt', ar: 'مناديل مبللة' }],
  ['Masturbation Cup', { 'zh-CN': '飞机杯', 'zh-TW': '飛機杯', ja: 'オナホール', ko: '오나홀', es: 'Masturbador', fr: 'Masturbateur', de: 'Masturbator', it: 'Masturbatore', pt: 'Masturbador', 'pt-BR': 'Masturbador', ru: 'Мастурбатор', ms: 'Cawan masturbasi', id: 'Cup masturbasi', th: 'ถ้วยช่วยตัว', vi: 'Cốc thủ dâm' }],
  ['Masturbator Cup', { 'zh-CN': '飞机杯', 'zh-TW': '飛機杯', ja: 'オナホール', ko: '오나홀', es: 'Masturbador', fr: 'Masturbateur', de: 'Masturbator', it: 'Masturbatore', pt: 'Masturbador', 'pt-BR': 'Masturbador', ru: 'Мастурбатор', ms: 'Cawan masturbasi', id: 'Cup masturbasi', th: 'ถ้วยช่วยตัว', vi: 'Cốc thủ dâm' }],
  ['Masturbator', { 'zh-CN': '飞机杯', 'zh-TW': '飛機杯', ja: 'オナホール', ko: '오나홀', es: 'Masturbador', fr: 'Masturbateur', de: 'Masturbator', it: 'Masturbatore', pt: 'Masturbador', 'pt-BR': 'Masturbador', ru: 'Мастурбатор', ms: 'Masturbator', id: 'Masturbator', th: 'มาสเตอร์เบเตอร์', vi: 'Đồ thủ dâm' }],
  ['Masturbation', { 'zh-CN': '自慰', 'zh-TW': '自慰', ja: 'オナニー', ko: '자위', es: 'Masturbación', fr: 'Masturbation', de: 'Masturbation', it: 'Masturbazione', pt: 'Masturbação', 'pt-BR': 'Masturbação', ru: 'Мастурбация', ms: 'Masturbasi', id: 'Masturbasi', th: 'ช่วยตัว', vi: 'Thủ dâm' }],
  ['Lubricant', { 'zh-CN': '润滑液', 'zh-TW': '潤滑液', ja: 'ローション', ko: '윤활제', es: 'Lubricante', fr: 'Lubrifiant', de: 'Gleitmittel', it: 'Lubrificante', pt: 'Lubrificante', 'pt-BR': 'Lubrificante', ru: 'Смазка', ms: 'Pelincir', id: 'Pelumas', th: 'เจลหล่อลื่น', vi: 'Gel bôi trơn', ar: 'مزلق' }],
  ['Vibrating Wand', { 'zh-CN': '震动棒', 'zh-TW': '震動棒', ja: '電マ', ko: '완드', es: 'Varita vibradora', fr: 'Wand vibrant', de: 'Magic Wand', it: 'Wand vibrante', pt: 'Varinha vibratória', 'pt-BR': 'Varinha vibratória', ru: 'Вибромассажёр', ms: 'Tongkat bergetar', id: 'Tongkat getar', th: 'ไม้สั่น', vi: 'Chày rung' }],
  ['Nightdress', { 'zh-CN': '睡裙', 'zh-TW': '睡裙', ja: 'ナイトドレス', ko: '나잇드레스', es: 'Camisón', fr: 'Nuisette', de: 'Nachthemd', it: 'Camicia da notte', pt: 'Camisa de noite', 'pt-BR': 'Camisola', ru: 'Ночная сорочка', ms: 'Gaun malam', id: 'Gaun malam', th: 'ชุดนอน', vi: 'Váy ngủ' }],
  ['Chargeable', { 'zh-CN': '充电', 'zh-TW': '充電', ja: '充電式', ko: '충전식', es: 'Recargable', fr: 'Rechargeable', de: 'Aufladbar', it: 'Ricaricabile', pt: 'Recarregável', 'pt-BR': 'Recarregável', ru: 'Аккумуляторный', ms: 'Boleh cas', id: 'Chargeable', th: 'ชาร์จได้', vi: 'Sạc được' }],
  ['Realistic', { 'zh-CN': '仿真', 'zh-TW': '仿真', ja: 'リアル', ko: '리얼', es: 'Realista', fr: 'Réaliste', de: 'Realistisch', it: 'Realistico', pt: 'Realista', 'pt-BR': 'Realista', ru: 'Реалистичный', ms: 'Realistik', id: 'Realistis', th: 'สมจริง', vi: 'Chân thực' }],
  ['Edible', { 'zh-CN': '可食用', 'zh-TW': '可食用', ja: '食用可', ko: '식용', es: 'Comestible', fr: 'Comestible', de: 'Essbar', it: 'Commestibile', pt: 'Comestível', 'pt-BR': 'Comestível', ru: 'Съедобный', ms: 'Boleh dimakan', id: 'Bisa dimakan', th: 'กินได้', vi: 'Ăn được' }],
  ['Hollow Out', { 'zh-CN': '镂空', 'zh-TW': '鏤空', ja: 'カットアウト', ko: '컷아웃', es: 'Recortado', fr: 'Ajouré', de: 'Cut-out', it: 'Cut-out', pt: 'Recortado', 'pt-BR': 'Recortado', ru: 'Вырез', ms: 'Berongga', id: 'Hollow', th: 'เว้า', vi: 'Cut-out' }],
  ['Personal Lubricant', { 'zh-CN': '人体润滑液', 'zh-TW': '人體潤滑液', ja: '潤滑ゼリー', ko: '개인 윤활제', es: 'Lubricante personal', fr: 'Lubrifiant intime', de: 'Gleitgel', it: 'Lubrificante intimo', pt: 'Lubrificante íntimo', 'pt-BR': 'Lubrificante íntimo', ru: 'Интимная смазка', ms: 'Pelincir peribadi', th: 'เจลหล่อลื่น', vi: 'Gel bôi trơn' }],
  ['Ejaculation', { 'zh-CN': '射精', 'zh-TW': '射精', ja: '射精', ko: '사정', es: 'Eyaculación', fr: 'Éjaculation', de: 'Ejakulation', it: 'Eiaculazione', pt: 'Ejaculação', 'pt-BR': 'Ejaculação', ru: 'Эякуляция', ms: 'Ejakulasi', id: 'Ejakulasi', th: 'หลั่ง', vi: 'Xuất tinh' }],
  ['Delay Spray', { 'zh-CN': '延时喷雾', 'zh-TW': '延時噴霧', ja: 'ディレイスプレー', ko: '지연 스프레이', es: 'Spray retardante', fr: 'Spray retardant', de: 'Delay Spray', it: 'Spray ritardante', pt: 'Spray retardante', 'pt-BR': 'Spray retardante', ru: 'Спрей-задержка', ms: 'Semburan melambatkan', th: 'สเปรย์ดีเลย์', vi: 'Xịt kéo dài' }],
  ['Dildo', { 'zh-CN': '假阳具', 'zh-TW': '假陽具', ja: 'ディルド', ko: '딜도', es: 'Dildo', fr: 'Gode', de: 'Dildo', it: 'Dildo', pt: 'Dildo', 'pt-BR': 'Dildo', ru: 'Фаллоимитатор', ms: 'Dildo', id: 'Dildo', th: 'ดิลโด', vi: 'Dương vật giả' }],
  ['Dildos', { 'zh-CN': '假阳具', 'zh-TW': '假陽具', ja: 'ディルド', ko: '딜도', es: 'Dildos', fr: 'Godes', de: 'Dildos', it: 'Dildo', pt: 'Dildos', 'pt-BR': 'Dildos', ru: 'Фаллоимитаторы', ms: 'Dildo', th: 'ดิลโด', vi: 'Dương vật giả' }],
  ['Anal', { 'zh-CN': '后庭', 'zh-TW': '後庭', ja: 'アナル', ko: '애널', es: 'Anal', fr: 'Anal', de: 'Anal', it: 'Anale', pt: 'Anal', 'pt-BR': 'Anal', ru: 'Анальный', ms: 'Anal', id: 'Anal', th: 'ทวาร', vi: 'Hậu môn' }],
  ['Vagina', { 'zh-CN': '阴道', 'zh-TW': '陰道', ja: 'ヴァギナ', ko: '질', es: 'Vagina', fr: 'Vagin', de: 'Vagina', it: 'Vagina', pt: 'Vagina', 'pt-BR': 'Vagina', ru: 'Вагина', ms: 'Vagina', id: 'Vagina', th: 'ช่องคลอด', vi: 'Âm đạo' }],
  ['Oral Sex', { 'zh-CN': '口部', 'zh-TW': '口部', ja: 'オーラル', ko: '오럴', es: 'Oral', fr: 'Oral', de: 'Oral', it: 'Orale', pt: 'Oral', 'pt-BR': 'Oral', ru: 'Оральный', ms: 'Oral', id: 'Oral', th: 'ออรัล', vi: 'Miệng' }],
  ['Purple', { 'zh-CN': '紫色', 'zh-TW': '紫色', ja: 'パープル', ko: '퍼플', es: 'Morado', fr: 'Violet', de: 'Lila', it: 'Viola', pt: 'Roxo', 'pt-BR': 'Roxo', ru: 'Фиолетовый', ms: 'Ungu', id: 'Ungu', th: 'ม่วง', vi: 'Tím' }],
  ['Blue', { 'zh-CN': '蓝色', 'zh-TW': '藍色', ja: 'ブルー', ko: '블루', es: 'Azul', fr: 'Bleu', de: 'Blau', it: 'Blu', pt: 'Azul', 'pt-BR': 'Azul', ru: 'Синий', ms: 'Biru', id: 'Biru', th: 'น้ำเงิน', vi: 'Xanh' }],
  ['Green', { 'zh-CN': '绿色', 'zh-TW': '綠色', ja: 'グリーン', ko: '그린', es: 'Verde', fr: 'Vert', de: 'Grün', it: 'Verde', pt: 'Verde', 'pt-BR': 'Verde', ru: 'Зелёный', ms: 'Hijau', id: 'Hijau', th: 'เขียว', vi: 'Xanh lá' }],
  ['Gold', { 'zh-CN': '金色', 'zh-TW': '金色', ja: 'ゴールド', ko: '골드', es: 'Dorado', fr: 'Or', de: 'Gold', it: 'Oro', pt: 'Dourado', 'pt-BR': 'Dourado', ru: 'Золотой', ms: 'Emas', id: 'Emas', th: 'ทอง', vi: 'Vàng' }],
  ['Grey', { 'zh-CN': '灰色', 'zh-TW': '灰色', ja: 'グレー', ko: '그레이', es: 'Gris', fr: 'Gris', de: 'Grau', it: 'Grigio', pt: 'Cinza', 'pt-BR': 'Cinza', ru: 'Серый', ms: 'Kelabu', id: 'Abu-abu', th: 'เทา', vi: 'Xám' }],
  ['Yellow', { 'zh-CN': '黄色', 'zh-TW': '黃色', ja: 'イエロー', ko: '옐로우', es: 'Amarillo', fr: 'Jaune', de: 'Gelb', it: 'Giallo', pt: 'Amarelo', 'pt-BR': 'Amarelo', ru: 'Жёлтый', ms: 'Kuning', id: 'Kuning', th: 'เหลือง', vi: 'Vàng' }],
  ['Female', { 'zh-CN': '女用', 'zh-TW': '女用', ja: '女性用', ko: '여성용', es: 'Femenino', fr: 'Féminin', de: 'Damen', it: 'Femminile', pt: 'Feminino', 'pt-BR': 'Feminino', ru: 'Женский', ms: 'Wanita', id: 'Wanita', th: 'ผู้หญิง', vi: 'Nữ' }],
  ['Male', { 'zh-CN': '男用', 'zh-TW': '男用', ja: '男性用', ko: '남성용', es: 'Masculino', fr: 'Masculin', de: 'Herren', it: 'Maschile', pt: 'Masculino', 'pt-BR': 'Masculino', ru: 'Мужской', ms: 'Lelaki', id: 'Pria', th: 'ผู้ชาย', vi: 'Nam', ar: 'رجالي' }],
  ['Delay', { 'zh-CN': '延时', 'zh-TW': '延時', ja: 'ディレイ', ko: '지연', es: 'Retraso', fr: 'Retard', de: 'Delay', it: 'Ritardo', pt: 'Retardo', 'pt-BR': 'Retardo', ru: 'Задержка', ms: 'Melambatkan', id: 'Delay', th: 'ดีเลย์', vi: 'Kéo dài' }],
  ['Tissue', { 'zh-CN': '湿巾', 'zh-TW': '紙巾', ja: 'ティッシュ', ko: '티슈', es: 'Pañuelo', fr: 'Mouchoir', de: 'Tuch', it: 'Fazzoletto', pt: 'Lenço', 'pt-BR': 'Lenço', ru: 'Салфетка', ms: 'Tisu', id: 'Tisu', th: 'ทิชชู่', vi: 'Khăn' }],
  ['Wet', { 'zh-CN': '湿', 'zh-TW': '濕', ja: 'ウェット', ko: '웨트', es: 'Húmedo', fr: 'Humide', de: 'Feucht', it: 'Umido', pt: 'Húmido', 'pt-BR': 'Úmido', ru: 'Влажный', ms: 'Basah', id: 'Basah', th: 'เปียก', vi: 'Ướt' }],
  ['Cup', { 'zh-CN': '杯', 'zh-TW': '杯', ja: 'カップ', ko: '컵', es: 'Copa', fr: 'Cup', de: 'Cup', it: 'Cup', pt: 'Copo', 'pt-BR': 'Copo', ru: 'Стакан', ms: 'Cawan', id: 'Cup', th: 'คัพ', vi: 'Cốc' }],
  ['Wand', { 'zh-CN': '棒', 'zh-TW': '棒', ja: 'ワンド', ko: '완드', es: 'Varita', fr: 'Wand', de: 'Stab', it: 'Wand', pt: 'Varinha', 'pt-BR': 'Varinha', ru: 'Жезл', ms: 'Tongkat', id: 'Tongkat', th: 'วอนด์', vi: 'Chày' }],
  ['Massager', { 'zh-CN': '按摩器', 'zh-TW': '按摩器', ja: 'マッサージャー', ko: '마사지기', es: 'Masajeador', fr: 'Masseur', de: 'Massager', it: 'Massaggiatore', pt: 'Massajador', 'pt-BR': 'Massageador', ru: 'Массажёр', ms: 'Pengurut', id: 'Pijat', th: 'เครื่องนวด', vi: 'Máy massage' }],
  ['Spray', { 'zh-CN': '喷雾', 'zh-TW': '噴霧', ja: 'スプレー', ko: '스프레이', es: 'Spray', fr: 'Spray', de: 'Spray', it: 'Spray', pt: 'Spray', 'pt-BR': 'Spray', ru: 'Спрей', ms: 'Semburan', id: 'Semprot', th: 'สเปรย์', vi: 'Xịt' }],
  ['Strawberry', { 'zh-CN': '草莓', 'zh-TW': '草莓', ja: 'ストロベリー', ko: '딸기', es: 'Fresa', fr: 'Fraise', de: 'Erdbeere', it: 'Fragola', pt: 'Morango', 'pt-BR': 'Morango', ru: 'Клубника', ms: 'Strawberi', id: 'Stroberi', th: 'สตรอว์เบอร์รี', vi: 'Dâu' }],
  ['Warming', { 'zh-CN': '热感', 'zh-TW': '熱感', ja: 'ウォーミング', ko: '워밍', es: 'Calentamiento', fr: 'Chauffant', de: 'Wärmend', it: 'Riscaldante', pt: 'Aquecimento', 'pt-BR': 'Aquecimento', ru: 'Согревающий', ms: 'Memanaskan', id: 'Hangat', th: 'อุ่น', vi: 'Ấm' }],
  ['Cooling', { 'zh-CN': '冷感', 'zh-TW': '冷感', ja: 'クーリング', ko: '쿨링', es: 'Refrescante', fr: 'Rafraîchissant', de: 'Kühlend', it: 'Rinfrescante', pt: 'Refrescante', 'pt-BR': 'Refrescante', ru: 'Охлаждающий', ms: 'Menyejukkan', id: 'Dingin', th: 'เย็น', vi: 'Mát' }],
  ['Academy Girl', { 'zh-CN': '学院风', 'zh-TW': '學院風', ja: '学園', ko: '교복 스타일', es: 'Colegiala', fr: 'Écolière', de: 'Schulmädchen', it: 'Scolaretta', pt: 'Colegial', 'pt-BR': 'Colegial', ru: 'Школьница', ms: 'Gadis akademi', th: 'นักเรียน', vi: 'Nữ sinh' }],
  ['Orgasm', { 'zh-CN': '高潮', 'zh-TW': '高潮', ja: 'オーガズム', ko: '오르가즘', es: 'Orgasmo', fr: 'Orgasme', de: 'Orgasmus', it: 'Orgasm', pt: 'Orgasmo', 'pt-BR': 'Orgasmo', ru: 'Оргазм', ms: 'Orgasm', id: 'Orgasme', th: 'จุดสุดยอด', vi: 'Cực khoái' }],
]

const existing = []
const re = /\{ en: "([^"]+)", map: (\{[\s\S]*?\}) \}/g
let hit
while ((hit = re.exec(src))) {
  existing.push({ en: hit[1], map: JSON.parse(hit[2]) })
}

const byEn = new Map(existing.map((e) => [e.en, e]))
for (const [en, map] of extra) {
  const prev = byEn.get(en)?.map || {}
  byEn.set(en, { en, map: { ...prev, ...map } })
}
const merged = [...byEn.values()].sort((a, b) => b.en.length - a.en.length)

let body = `/* AUTO-GENERATED / patched product glossary */
import type { LocaleCode } from './locales'

export const PRODUCT_PHRASES: { en: string; map: Partial<Record<LocaleCode, string>> }[] = [
`
for (const row of merged) {
  body += `  { en: ${JSON.stringify(row.en)}, map: ${JSON.stringify(row.map)} },\n`
}
body += `]

export function localizeProductName(name: string, locale: LocaleCode): string {
  if (!name) return name
  if (locale === 'en') return name
  let out = String(name)
  for (const { en, map } of PRODUCT_PHRASES) {
    const hit = map[locale]
    if (!hit) continue
    const escaped = en.replace(/[.*+?^$\{}()|[\\]\\\\]/g, '\\\\$&')
    out = out.replace(new RegExp(escaped, 'gi'), hit)
  }
  return out
}
`

writeFileSync(path, body, 'utf8')
console.log('phrases', merged.length)
