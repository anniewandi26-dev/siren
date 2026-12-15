/**
 * Generates src/i18n/productTerms.ts — glossary for product title localization.
 * Run: node scripts/generate-product-i18n.mjs
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const out = join(__dirname, '../src/i18n/productTerms.ts')

/** English phrase → per-locale translation (longest phrases first when applying) */
const phrases = {
  'See-through': {
    'zh-CN': '透视', 'zh-TW': '透視', ja: 'シースルー', ko: '시스루', es: 'Transparente', fr: 'Transparent', de: 'Durchsichtig', it: 'Trasparente', pt: 'Transparente', 'pt-BR': 'Transparente', ru: 'Прозрачный', ar: 'شفاف', hi: 'पारदर्शी', th: 'ซีทรู', vi: 'Xuyên thấu', id: 'Transparan', ms: 'Lutsinar', tr: 'Transparan', pl: 'Przezroczysty', nl: 'Doorzichtig', sv: 'Genomskinlig', da: 'Gennemsigtig', fi: 'Läpinäkyvä', no: 'Gjennomsiktig', cs: 'Průhledný', el: 'Διάφανο', he: 'שקוף', hu: 'Átlátszó', ro: 'Transparent', uk: 'Прозорий', bn: 'স্বচ্ছ', tl: 'See-through', fa: 'شفاف', ur: 'شفاف', sw: 'Yenye uwazi',
  },
  Seethrough: {
    'zh-CN': '透视', 'zh-TW': '透視', ja: 'シースルー', ko: '시스루', es: 'Transparente', fr: 'Transparent', de: 'Durchsichtig', it: 'Trasparente', pt: 'Transparente', 'pt-BR': 'Transparente', ru: 'Прозрачный', ar: 'شفاف', hi: 'पारदर्शी', th: 'ซีทรู', vi: 'Xuyên thấu', id: 'Transparan', ms: 'Lutsinar', tr: 'Transparan', pl: 'Przezroczysty', nl: 'Doorzichtig', sv: 'Genomskinlig', da: 'Gennemsigtig', fi: 'Läpinäkyvä', no: 'Gjennomsiktig', cs: 'Průhledný', el: 'Διάφανο', he: 'שקוף', hu: 'Átlátszó', ro: 'Transparent', uk: 'Прозорий', bn: 'স্বচ্ছ', tl: 'See-through', fa: 'شفاف', ur: 'شفاف', sw: 'Yenye uwazi',
  },
  Sleepwear: {
    'zh-CN': '睡衣', 'zh-TW': '睡衣', ja: 'スリープウェア', ko: '슬립웨어', es: 'Ropa de dormir', fr: 'Nuisette', de: 'Nachtwäsche', it: 'Indumenti da notte', pt: 'Roupa de dormir', 'pt-BR': 'Roupa de dormir', ru: 'Одежда для сна', ar: 'ملابس نوم', hi: 'नाइटवियर', th: 'ชุดนอน', vi: 'Đồ ngủ', id: 'Piyama', ms: 'Pakaian tidur', tr: 'Gecelik', pl: 'Bielizna nocna', nl: 'Nachtkleding', sv: 'Nattkläder', da: 'Nattøj', fi: 'Yöasu', no: 'Nattøy', cs: 'Noční prádlo', el: 'Νυχτικά', he: 'בגדי שינה', hu: 'Hálóruha', ro: 'Lenjerie de noapte', uk: 'Нічний одяг', bn: 'নাইটওয়্যার', tl: 'Pajama', fa: 'لباس خواب', ur: 'نائٹ ویئر', sw: 'Nguo za kulala',
  },
  Bodysuit: {
    'zh-CN': '连体衣', 'zh-TW': '連身衣', ja: 'ボディスーツ', ko: '바디수트', es: 'Body', fr: 'Body', de: 'Body', it: 'Body', pt: 'Body', 'pt-BR': 'Body', ru: 'Боди', ar: 'بودي سوت', hi: 'बॉडीसूट', th: 'บอดี้สูท', vi: 'Bodysuit', id: 'Bodysuit', ms: 'Bodysuit', tr: 'Bodysuit', pl: 'Body', nl: 'Bodysuit', sv: 'Body', da: 'Body', fi: 'Body', no: 'Body', cs: 'Body', el: 'Κορμάκι', he: 'בדיסוט', hu: 'Body', ro: 'Body', uk: 'Боді', bn: 'বডিস্যুট', tl: 'Bodysuit', fa: 'بادی‌سوت', ur: 'باڈی سوٹ', sw: 'Bodysuit',
  },
  Lingerie: {
    'zh-CN': '情趣内衣', 'zh-TW': '情趣內衣', ja: 'ランジェリー', ko: '란제리', es: 'Lencería', fr: 'Lingerie', de: 'Dessous', it: 'Lingerie', pt: 'Lingerie', 'pt-BR': 'Lingerie', ru: 'Бельё', ar: 'لانجري', hi: 'लिंजरी', th: 'ชุดชั้นใน', vi: 'Nội y', id: 'Lingerie', ms: 'Lingerie', tr: 'İç çamaşırı', pl: 'Bielizna', nl: 'Lingerie', sv: 'Underkläder', da: 'Lingeri', fi: 'Alusvaatteet', no: 'Undertøy', cs: 'Prádlo', el: 'Εσώρουχα', he: 'הלבשה תחתונה', hu: 'Fehérnemű', ro: 'Lenjerie', uk: 'Білизна', bn: 'লিঙ্গেরি', tl: 'Lingerie', fa: 'لباس زیر', ur: 'لنچری', sw: 'Nguo za ndani',
  },
  Sexy: {
    'zh-CN': '性感', 'zh-TW': '性感', ja: 'セクシー', ko: '섹시', es: 'Sexy', fr: 'Sexy', de: 'Sexy', it: 'Sexy', pt: 'Sexy', 'pt-BR': 'Sexy', ru: 'Секси', ar: 'مثير', hi: 'सेक्सी', th: 'เซ็กซี่', vi: 'Gợi cảm', id: 'Seksi', ms: 'Seksi', tr: 'Seksi', pl: 'Sexy', nl: 'Sexy', sv: 'Sexig', da: 'Sexet', fi: 'Seksikäs', no: 'Sexy', cs: 'Sexy', el: 'Σέξι', he: 'סקסי', hu: 'Szexi', ro: 'Sexy', uk: 'Сексі', bn: 'সেক্সি', tl: 'Sexy', fa: 'سکسی', ur: 'سیکسی', sw: 'Sexy',
  },
  Lace: {
    'zh-CN': '蕾丝', 'zh-TW': '蕾絲', ja: 'レース', ko: '레이스', es: 'Encaje', fr: 'Dentelle', de: 'Spitze', it: 'Pizzo', pt: 'Renda', 'pt-BR': 'Renda', ru: 'Кружево', ar: 'دانتيل', hi: 'लेस', th: 'ลูกไม้', vi: 'Ren', id: 'Renda', ms: 'Renda', tr: 'Dantel', pl: 'Koronka', nl: 'Kant', sv: 'Spets', da: 'Blonder', fi: 'Pitsi', no: 'Blonder', cs: 'Krajka', el: 'Δαντέλα', he: 'תחרה', hu: 'Csipke', ro: 'Dantelă', uk: 'Мереживо', bn: 'লেস', tl: 'Lace', fa: 'توری', ur: 'لیس', sw: 'Lace',
  },
  Mesh: {
    'zh-CN': '网纱', 'zh-TW': '網紗', ja: 'メッシュ', ko: '메시', es: 'Malla', fr: 'Résille', de: 'Netz', it: 'Rete', pt: 'Rede', 'pt-BR': 'Arrastão', ru: 'Сетка', ar: 'شبكي', hi: 'मेश', th: 'ตาข่าย', vi: 'Lưới', id: 'Mesh', ms: 'Mesh', tr: 'File', pl: 'Siatka', nl: 'Mesh', sv: 'Nät', da: 'Net', fi: 'Verkko', no: 'Nett', cs: 'Síťovina', el: 'Δίχτυ', he: 'רשת', hu: 'Háló', ro: 'Plasă', uk: 'Сітка', bn: 'মেশ', tl: 'Mesh', fa: 'توری', ur: 'میش', sw: 'Mesh',
  },
  Sheer: {
    'zh-CN': '薄纱', 'zh-TW': '薄紗', ja: 'シアー', ko: '쉬어', es: 'Translúcido', fr: 'Transparent', de: 'Transparent', it: 'Sheer', pt: 'Translúcido', 'pt-BR': 'Translúcido', ru: 'Полупрозрачный', ar: 'شفاف', hi: 'शीयर', th: 'ชีร์', vi: 'Mỏng', id: 'Tipis', ms: 'Nipis', tr: 'İnce', pl: 'Prześwitujący', nl: 'Sheer', sv: 'Skir', da: 'Gennemsigtig', fi: 'Ohut', no: 'Gjennomsiktig', cs: 'Průsvitný', el: 'Διάφανο', he: 'שקוף', hu: 'Áttetsző', ro: 'Transparent', uk: 'Напівпрозорий', bn: 'শিয়ার', tl: 'Sheer', fa: 'نازک', ur: 'شیئر', sw: 'Sheer',
  },
  Dress: {
    'zh-CN': '连衣裙', 'zh-TW': '洋裝', ja: 'ドレス', ko: '드레스', es: 'Vestido', fr: 'Robe', de: 'Kleid', it: 'Abito', pt: 'Vestido', 'pt-BR': 'Vestido', ru: 'Платье', ar: 'فستان', hi: 'ड्रेस', th: 'เดรส', vi: 'Váy', id: 'Gaun', ms: 'Gaun', tr: 'Elbise', pl: 'Sukienka', nl: 'Jurk', sv: 'Klänning', da: 'Kjole', fi: 'Mekko', no: 'Kjole', cs: 'Šaty', el: 'Φόρεμα', he: 'שמלה', hu: 'Ruha', ro: 'Rochie', uk: 'Сукня', bn: 'ড্রেস', tl: 'Damit', fa: 'پیراهن', ur: 'ڈریس', sw: 'Mavazi',
  },
  Uniform: {
    'zh-CN': '制服', 'zh-TW': '制服', ja: '制服', ko: '유니폼', es: 'Uniforme', fr: 'Uniforme', de: 'Uniform', it: 'Uniforme', pt: 'Uniforme', 'pt-BR': 'Uniforme', ru: 'Униформа', ar: 'زي', hi: 'यूनिफॉर्म', th: 'ยูนิฟอร์ม', vi: 'Đồng phục', id: 'Seragam', ms: 'Uniform', tr: 'Üniforma', pl: 'Mundur', nl: 'Uniform', sv: 'Uniform', da: 'Uniform', fi: 'Uniformu', no: 'Uniform', cs: 'Uniforma', el: 'Στολή', he: 'מדים', hu: 'Egyenruha', ro: 'Uniformă', uk: 'Уніформа', bn: 'ইউনিফর্ম', tl: 'Uniform', fa: 'یونیفرم', ur: 'یونیفارم', sw: 'Sare',
  },
  Bunny: {
    'zh-CN': '兔女郎', 'zh-TW': '兔女郎', ja: 'バニー', ko: '버니', es: 'Bunny', fr: 'Bunny', de: 'Bunny', it: 'Bunny', pt: 'Bunny', 'pt-BR': 'Bunny', ru: 'Барни', ar: 'بيني', hi: 'बनी', th: 'บันนี่', vi: 'Thỏ', id: 'Bunny', ms: 'Bunny', tr: 'Bunny', pl: 'Bunny', nl: 'Bunny', sv: 'Bunny', da: 'Bunny', fi: 'Bunny', no: 'Bunny', cs: 'Bunny', el: 'Bunny', he: 'באני', hu: 'Bunny', ro: 'Bunny', uk: 'Банні', bn: 'বানি', tl: 'Bunny', fa: 'بانی', ur: 'بنی', sw: 'Bunny',
  },
  Schoolgirl: {
    'zh-CN': '学生制服', 'zh-TW': '學生制服', ja: 'セーラー', ko: '교복', es: 'Colegiala', fr: 'Écolière', de: 'Schulmädchen', it: 'Scolaretta', pt: 'Colegial', 'pt-BR': 'Colegial', ru: 'Школьница', ar: 'طالبة', hi: 'स्कूली', th: 'นักเรียน', vi: 'Nữ sinh', id: 'Pelajar', ms: 'Pelajar', tr: 'Öğrenci', pl: 'Uczennica', nl: 'Schoolmeisje', sv: 'Skolflicka', da: 'Skolepige', fi: 'Koulutyttö', no: 'Skolejente', cs: 'Školačka', el: 'Μαθήτρια', he: 'תלמידה', hu: 'Diáklány', ro: 'Școlăriță', uk: 'Школярка', bn: 'স্কুলগার্ল', tl: 'Estudyante', fa: 'مدرسه‌ای', ur: 'سکول گرل', sw: 'Mwanafunzi',
  },
  Secretary: {
    'zh-CN': '秘书', 'zh-TW': '秘書', ja: '秘書', ko: '비서', es: 'Secretaria', fr: 'Secrétaire', de: 'Sekretärin', it: 'Segretaria', pt: 'Secretária', 'pt-BR': 'Secretária', ru: 'Секретарша', ar: 'سكرتيرة', hi: 'सचिव', th: 'เลขา', vi: 'Thư ký', id: 'Sekretaris', ms: 'Setiausaha', tr: 'Sekreter', pl: 'Sekretarka', nl: 'Secretaresse', sv: 'Sekreterare', da: 'Sekretær', fi: 'Sihteeri', no: 'Sekretær', cs: 'Sekretářka', el: 'Γραμματέας', he: 'מזכירה', hu: 'Titkárnő', ro: 'Secretară', uk: 'Секретарка', bn: 'সচিব', tl: 'Secretary', fa: 'منشی', ur: 'سکریٹری', sw: 'Katibu',
  },
  Vibrator: {
    'zh-CN': '震动棒', 'zh-TW': '震動棒', ja: 'バイブレーター', ko: '바이브레이터', es: 'Vibrador', fr: 'Vibromasseur', de: 'Vibrator', it: 'Vibratore', pt: 'Vibrador', 'pt-BR': 'Vibrador', ru: 'Вибратор', ar: 'هزاز', hi: 'वाइब्रेटर', th: 'ไวเบรเตอร์', vi: 'Máy rung', id: 'Vibrator', ms: 'Vibrator', tr: 'Vibratör', pl: 'Wibrator', nl: 'Vibrator', sv: 'Vibrator', da: 'Vibrator', fi: 'Vibraattori', no: 'Vibrator', cs: 'Vibrátor', el: 'Δονητής', he: 'ויברטור', hu: 'Vibrátor', ro: 'Vibrator', uk: 'Вібратор', bn: 'ভাইব্রেটর', tl: 'Vibrator', fa: 'ویبراتور', ur: 'وائبریٹر', sw: 'Vibrator',
  },
  Black: {
    'zh-CN': '黑色', 'zh-TW': '黑色', ja: 'ブラック', ko: '블랙', es: 'Negro', fr: 'Noir', de: 'Schwarz', it: 'Nero', pt: 'Preto', 'pt-BR': 'Preto', ru: 'Чёрный', ar: 'أسود', hi: 'काला', th: 'ดำ', vi: 'Đen', id: 'Hitam', ms: 'Hitam', tr: 'Siyah', pl: 'Czarny', nl: 'Zwart', sv: 'Svart', da: 'Sort', fi: 'Musta', no: 'Svart', cs: 'Černá', el: 'Μαύρο', he: 'שחור', hu: 'Fekete', ro: 'Negru', uk: 'Чорний', bn: 'কালো', tl: 'Itim', fa: 'مشکی', ur: 'سیاہ', sw: 'Nyeusi',
  },
  White: {
    'zh-CN': '白色', 'zh-TW': '白色', ja: 'ホワイト', ko: '화이트', es: 'Blanco', fr: 'Blanc', de: 'Weiß', it: 'Bianco', pt: 'Branco', 'pt-BR': 'Branco', ru: 'Белый', ar: 'أبيض', hi: 'सफेद', th: 'ขาว', vi: 'Trắng', id: 'Putih', ms: 'Putih', tr: 'Beyaz', pl: 'Biały', nl: 'Wit', sv: 'Vit', da: 'Hvid', fi: 'Valkoinen', no: 'Hvit', cs: 'Bílá', el: 'Λευκό', he: 'לבן', hu: 'Fehér', ro: 'Alb', uk: 'Білий', bn: 'সাদা', tl: 'Puti', fa: 'سفید', ur: 'سفید', sw: 'Nyeupe',
  },
  Red: {
    'zh-CN': '红色', 'zh-TW': '紅色', ja: 'レッド', ko: '레드', es: 'Rojo', fr: 'Rouge', de: 'Rot', it: 'Rosso', pt: 'Vermelho', 'pt-BR': 'Vermelho', ru: 'Красный', ar: 'أحمر', hi: 'लाल', th: 'แดง', vi: 'Đỏ', id: 'Merah', ms: 'Merah', tr: 'Kırmızı', pl: 'Czerwony', nl: 'Rood', sv: 'Röd', da: 'Rød', fi: 'Punainen', no: 'Rød', cs: 'Červená', el: 'Κόκκινο', he: 'אדום', hu: 'Piros', ro: 'Roșu', uk: 'Червоний', bn: 'লাল', tl: 'Pula', fa: 'قرمز', ur: 'سرخ', sw: 'Nyekundu',
  },
  Pink: {
    'zh-CN': '粉色', 'zh-TW': '粉色', ja: 'ピンク', ko: '핑크', es: 'Rosa', fr: 'Rose', de: 'Pink', it: 'Rosa', pt: 'Rosa', 'pt-BR': 'Rosa', ru: 'Розовый', ar: 'وردي', hi: 'गुलाबी', th: 'ชมพู', vi: 'Hồng', id: 'Pink', ms: 'Merah jambu', tr: 'Pembe', pl: 'Różowy', nl: 'Roze', sv: 'Rosa', da: 'Pink', fi: 'Pinkki', no: 'Rosa', cs: 'Růžová', el: 'Ροζ', he: 'ורוד', hu: 'Rózsaszín', ro: 'Roz', uk: 'Рожевий', bn: 'গোলাপি', tl: 'Rosas', fa: 'صورتی', ur: 'گلابی', sw: 'Pink',
  },
  Body: {
    'zh-CN': '连体', 'zh-TW': '連身', ja: 'ボディ', ko: '바디', es: 'Body', fr: 'Body', de: 'Body', it: 'Body', pt: 'Body', 'pt-BR': 'Body', ru: 'Боди', ar: 'بودي', hi: 'बॉडी', th: 'บอดี้', vi: 'Body', id: 'Body', ms: 'Body', tr: 'Body', pl: 'Body', nl: 'Body', sv: 'Body', da: 'Body', fi: 'Body', no: 'Body', cs: 'Body', el: 'Body', he: 'Body', hu: 'Body', ro: 'Body', uk: 'Боді', bn: 'বডি', tl: 'Body', fa: 'بادی', ur: 'باڈی', sw: 'Body',
  },
  Set: {
    'zh-CN': '套装', 'zh-TW': '套裝', ja: 'セット', ko: '세트', es: 'Set', fr: 'Ensemble', de: 'Set', it: 'Set', pt: 'Conjunto', 'pt-BR': 'Conjunto', ru: 'Комплект', ar: 'طقم', hi: 'सेट', th: 'เซ็ต', vi: 'Bộ', id: 'Set', ms: 'Set', tr: 'Takım', pl: 'Komplet', nl: 'Set', sv: 'Set', da: 'Sæt', fi: 'Setti', no: 'Sett', cs: 'Set', el: 'Σετ', he: 'סט', hu: 'Szett', ro: 'Set', uk: 'Комплект', bn: 'সেট', tl: 'Set', fa: 'ست', ur: 'سیٹ', sw: 'Seti',
  },
  Open: {
    'zh-CN': '开裆', 'zh-TW': '開襠', ja: 'オープン', ko: '오픈', es: 'Abierto', fr: 'Ouvert', de: 'Offen', it: 'Aperto', pt: 'Aberto', 'pt-BR': 'Aberto', ru: 'Открытый', ar: 'مفتوح', hi: 'ओपन', th: 'เปิด', vi: 'Hở', id: 'Terbuka', ms: 'Terbuka', tr: 'Açık', pl: 'Otwarty', nl: 'Open', sv: 'Öppen', da: 'Åben', fi: 'Avoin', no: 'Åpen', cs: 'Otevřený', el: 'Ανοιχτό', he: 'פתוח', hu: 'Nyitott', ro: 'Deschis', uk: 'Відкритий', bn: 'ওপেন', tl: 'Open', fa: 'باز', ur: 'اوپن', sw: 'Wazi',
  },
  Bust: {
    'zh-CN': '胸', 'zh-TW': '胸', ja: 'バスト', ko: '버스트', es: 'Busto', fr: 'Buste', de: 'Büste', it: 'Busto', pt: 'Busto', 'pt-BR': 'Busto', ru: 'Бюст', ar: 'صدر', hi: 'बस्ट', th: 'อก', vi: 'Ngực', id: 'Dada', ms: 'Dada', tr: 'Göğüs', pl: 'Biust', nl: 'Buste', sv: 'Byst', da: 'Buste', fi: 'Rinta', no: 'Byste', cs: 'Poprsí', el: 'Στήθος', he: 'חזה', hu: 'Mell', ro: 'Bust', uk: 'Бюст', bn: 'বক্ষ', tl: 'Dibdib', fa: 'سینه', ur: 'بسٹ', sw: 'Kifua',
  },
}

const locales = [
  'en','zh-CN','zh-TW','ja','ko','es','fr','de','it','pt','pt-BR','ru','ar','hi','th','vi','id','ms','tr','pl','nl','sv','da','fi','no','cs','el','he','hu','ro','uk','bn','tl','fa','ur','sw',
]

let body = `/* AUTO-GENERATED by scripts/generate-product-i18n.mjs */
import type { LocaleCode } from './locales'

/** Longest phrases first — used to localize catalog product titles by IP locale */
export const PRODUCT_PHRASES: { en: string; map: Partial<Record<LocaleCode, string>> }[] = [
`

const sorted = Object.entries(phrases).sort((a, b) => b[0].length - a[0].length)
for (const [en, map] of sorted) {
  body += `  { en: ${JSON.stringify(en)}, map: ${JSON.stringify(map)} },\n`
}

body += `]

export function localizeProductName(name: string, locale: LocaleCode): string {
  if (!name) return name
  if (locale === 'en') return name
  let out = name
  for (const { en, map } of PRODUCT_PHRASES) {
    const hit = map[locale]
    if (!hit) continue
    const re = new RegExp(en.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'), 'gi')
    out = out.replace(re, hit)
  }
  return out
}
`

writeFileSync(out, body, 'utf8')
console.log('Wrote', out, 'phrases', sorted.length, 'locales', locales.length)
