/** 36 world languages + currency defaults */
export const LOCALES = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr', currency: 'USD' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文', dir: 'ltr', currency: 'CNY' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文', dir: 'ltr', currency: 'TWD' },
  { code: 'ja', name: 'Japanese', native: '日本語', dir: 'ltr', currency: 'JPY' },
  { code: 'ko', name: 'Korean', native: '한국어', dir: 'ltr', currency: 'KRW' },
  { code: 'es', name: 'Spanish', native: 'Español', dir: 'ltr', currency: 'EUR' },
  { code: 'fr', name: 'French', native: 'Français', dir: 'ltr', currency: 'EUR' },
  { code: 'de', name: 'German', native: 'Deutsch', dir: 'ltr', currency: 'EUR' },
  { code: 'it', name: 'Italian', native: 'Italiano', dir: 'ltr', currency: 'EUR' },
  { code: 'pt', name: 'Portuguese', native: 'Português', dir: 'ltr', currency: 'EUR' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)', native: 'Português (Brasil)', dir: 'ltr', currency: 'BRL' },
  { code: 'ru', name: 'Russian', native: 'Русский', dir: 'ltr', currency: 'RUB' },
  { code: 'ar', name: 'Arabic', native: 'العربية', dir: 'rtl', currency: 'AED' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', dir: 'ltr', currency: 'INR' },
  { code: 'th', name: 'Thai', native: 'ไทย', dir: 'ltr', currency: 'THB' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', dir: 'ltr', currency: 'VND' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', dir: 'ltr', currency: 'IDR' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', dir: 'ltr', currency: 'MYR' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', dir: 'ltr', currency: 'TRY' },
  { code: 'pl', name: 'Polish', native: 'Polski', dir: 'ltr', currency: 'PLN' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', dir: 'ltr', currency: 'EUR' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', dir: 'ltr', currency: 'SEK' },
  { code: 'da', name: 'Danish', native: 'Dansk', dir: 'ltr', currency: 'DKK' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', dir: 'ltr', currency: 'EUR' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', dir: 'ltr', currency: 'NOK' },
  { code: 'cs', name: 'Czech', native: 'Čeština', dir: 'ltr', currency: 'CZK' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', dir: 'ltr', currency: 'EUR' },
  { code: 'he', name: 'Hebrew', native: 'עברית', dir: 'rtl', currency: 'ILS' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', dir: 'ltr', currency: 'HUF' },
  { code: 'ro', name: 'Romanian', native: 'Română', dir: 'ltr', currency: 'RON' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', dir: 'ltr', currency: 'UAH' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', dir: 'ltr', currency: 'BDT' },
  { code: 'tl', name: 'Filipino', native: 'Filipino', dir: 'ltr', currency: 'PHP' },
  { code: 'fa', name: 'Persian', native: 'فارسی', dir: 'rtl', currency: 'IRR' },
  { code: 'ur', name: 'Urdu', native: 'اردو', dir: 'rtl', currency: 'PKR' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', dir: 'ltr', currency: 'KES' },
] as const

export type LocaleCode = (typeof LOCALES)[number]['code']

export const DEFAULT_LOCALE: LocaleCode = 'en'
export const BASE_CURRENCY = 'MYR'

/** Country ISO2 → locale (IP match) */
export const COUNTRY_TO_LOCALE: Record<string, LocaleCode> = {
  US: 'en', GB: 'en', AU: 'en', NZ: 'en', IE: 'en', CA: 'en',
  CN: 'zh-CN', SG: 'zh-CN',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  JP: 'ja',
  KR: 'ko',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  FR: 'fr', BE: 'fr', LU: 'fr',
  DE: 'de', AT: 'de', CH: 'de',
  IT: 'it',
  PT: 'pt',
  BR: 'pt-BR',
  RU: 'ru',
  AE: 'ar', SA: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar', MA: 'ar', JO: 'ar',
  IN: 'hi',
  TH: 'th',
  VN: 'vi',
  ID: 'id',
  MY: 'ms', BN: 'ms',
  TR: 'tr',
  PL: 'pl',
  NL: 'nl',
  SE: 'sv',
  DK: 'da',
  FI: 'fi',
  NO: 'no',
  CZ: 'cs',
  GR: 'el', CY: 'el',
  IL: 'he',
  HU: 'hu',
  RO: 'ro',
  UA: 'uk',
  BD: 'bn',
  PH: 'tl',
  IR: 'fa',
  PK: 'ur',
  KE: 'sw', TZ: 'sw', UG: 'sw',
}

/** Country → display currency (IP match) */
export const COUNTRY_TO_CURRENCY: Record<string, string> = {
  US: 'USD', CA: 'CAD', GB: 'GBP', AU: 'AUD', NZ: 'NZD', IE: 'EUR',
  CN: 'CNY', SG: 'SGD', TW: 'TWD', HK: 'HKD', MO: 'MOP',
  JP: 'JPY', KR: 'KRW',
  ES: 'EUR', FR: 'EUR', DE: 'EUR', IT: 'EUR', PT: 'EUR', NL: 'EUR',
  BE: 'EUR', AT: 'EUR', FI: 'EUR', GR: 'EUR', CY: 'EUR', LU: 'EUR',
  MX: 'MXN', AR: 'ARS', CO: 'COP', CL: 'CLP', BR: 'BRL',
  RU: 'RUB', UA: 'UAH',
  AE: 'AED', SA: 'SAR', EG: 'EGP', QA: 'QAR', KW: 'KWD',
  IN: 'INR', TH: 'THB', VN: 'VND', ID: 'IDR', MY: 'MYR', BN: 'BND',
  TR: 'TRY', PL: 'PLN', SE: 'SEK', DK: 'DKK', NO: 'NOK', CZ: 'CZK',
  IL: 'ILS', HU: 'HUF', RO: 'RON', BD: 'BDT', PH: 'PHP',
  IR: 'IRR', PK: 'PKR', KE: 'KES', TZ: 'TZS', UG: 'UGX', CH: 'CHF',
}

export function isLocale(code: string): code is LocaleCode {
  return LOCALES.some((l) => l.code === code)
}

export function localeMeta(code: LocaleCode) {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0]
}
