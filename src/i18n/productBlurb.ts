import type { LocaleCode } from './locales'

/** Short product detail blurb by locale (used on PDP) */
const BLURB: Partial<Record<LocaleCode, string>> = {
  en: 'Boutique piece with discreet packaging. Soft feel, private delivery, adult-only curation.',
  'zh-CN': '精品单品，隐私包装。触感柔软，私密配送，仅限成人选品。',
  'zh-TW': '精品單品，隱私包裝。觸感柔軟，私密配送，僅限成人選品。',
  ja: 'ブティック仕様。目立たない梱包、柔らかい質感、大人向けセレクト。',
  ko: '부티크 피스로 프라이빗 포장. 부드러운 감촉, 성인 전용 큐레이션.',
  es: 'Pieza boutique con embalaje discreto. Tacto suave, envío privado, solo adultos.',
  fr: 'Pièce boutique, emballage discret. Toucher doux, livraison privée, réservé aux adultes.',
  de: 'Boutique-Stück mit diskreter Verpackung. Weich, privat, nur für Erwachsene.',
  it: 'Pezzo boutique con imballo discreto. Morbido, consegna privata, solo adulti.',
  pt: 'Peça boutique com embalagem discreta. Toque suave, entrega privada, só adultos.',
  'pt-BR': 'Peça boutique com embalagem discreta. Toque macio, entrega privada, só adultos.',
  ru: 'Бутик-изделие с незаметной упаковкой. Мягко, приватно, только 18+.',
  ar: 'قطعة بوتيك بتغليف سري. ملمس ناعم وتوصيل خاص، للبالغين فقط.',
  hi: 'डिस्क्रीट पैकेजिंग के साथ बुटीक पीस। नरम स्पर्श, निजी डिलीवरी, केवल वयस्क।',
  th: 'ชิ้นบูติกแพ็กเงียบ สัมผัสนุ่ม ส่งแบบส่วนตัว สำหรับผู้ใหญ่เท่านั้น',
  vi: 'Món boutique đóng gói kín đáo. Mềm mại, giao riêng, chỉ dành cho người lớn.',
  id: 'Item butik dengan kemasan diskret. Lembut, pengiriman privat, khusus dewasa.',
  ms: 'Item butik dengan pembungkusan diskret. Lembut, penghantaran peribadi, dewasa sahaja.',
  tr: 'Gizli paketlemeli butik parça. Yumuşak his, özel teslimat, yalnızca yetişkinler.',
  pl: 'Boutique z dyskretnym opakowaniem. Miękkie, prywatna dostawa, tylko dla dorosłych.',
  nl: 'Boutique item met discrete verpakking. Zacht, privé levering, alleen volwassenen.',
  sv: 'Boutique med diskret förpackning. Mjuk känsla, privat leverans, endast 18+.',
  da: 'Boutique med diskret emballage. Blød, privat levering, kun voksne.',
  fi: 'Boutique-tuote huomaamattomalla pakkauksella. Pehmeä, yksityinen toimitus, vain aikuisille.',
  no: 'Boutique med diskret emballasje. Myk, privat levering, kun voksne.',
  cs: 'Boutique s diskrétním balením. Jemný omak, soukromé doručení, jen 18+.',
  el: 'Boutique με διακριτική συσκευασία. Απαλό, ιδιωτική παράδοση, μόνο ενήλικες.',
  he: 'פריט בוטיק באריזה דיסקרטית. רך, משלוח פרטי, למבוגרים בלבד.',
  hu: 'Boutique darab diszkrét csomagolással. Puha, privát szállítás, csak felnőtteknek.',
  ro: 'Piesă boutique cu ambalaj discret. Moale, livrare privată, doar adulți.',
  uk: 'Бутик-виріб з непомітною упаковкою. М’яко, приватна доставка, лише 18+.',
  bn: 'ডিসক্রিট প্যাকেজিংসহ বoutique পিস। নরম স্পর্শ, ব্যক্তিগত ডেলিভারি, শুধু প্রাপ্তবয়স্ক।',
  tl: 'Boutique piece na may discreet packaging. Malambot, pribadong delivery, adults only.',
  fa: 'قطعه بوتیک با بسته‌بندی محرمانه. نرم، ارسال خصوصی، فقط بزرگسالان.',
  ur: 'ڈسکریٹ پیکجنگ کے ساتھ بoutique پیس۔ نرم، نجی ڈیلیوری، صرف بالغ۔',
  sw: 'Kipande cha boutique chenye pakiti ya siri. Laini, uwasilishaji wa faragha, watu wazima tu.',
}

export function productBlurb(locale: LocaleCode): string {
  return BLURB[locale] || BLURB.en || ''
}
