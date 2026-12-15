import {
  COUNTRY_TO_CURRENCY,
  COUNTRY_TO_LOCALE,
  DEFAULT_LOCALE,
  isLocale,
  localeMeta,
  type LocaleCode,
} from './locales'

export type GeoProfile = {
  country: string
  locale: LocaleCode
  currency: string
  city?: string
  ip?: string
}

const FALLBACK: GeoProfile = {
  country: 'US',
  locale: DEFAULT_LOCALE,
  currency: 'USD',
}

async function fetchJson(url: string, ms = 4500): Promise<Record<string, unknown> | null> {
  const ctrl = new AbortController()
  const t = window.setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' })
    if (!res.ok) return null
    return (await res.json()) as Record<string, unknown>
  } catch {
    return null
  } finally {
    window.clearTimeout(t)
  }
}

function fromCountry(countryRaw: string, city?: string, ip?: string): GeoProfile {
  const country = (countryRaw || 'US').toUpperCase()
  const locale = COUNTRY_TO_LOCALE[country] ?? DEFAULT_LOCALE
  const currency = COUNTRY_TO_CURRENCY[country] ?? 'USD'
  return { country, locale, currency, city, ip }
}

function fromBrowser(): GeoProfile {
  const raw = (navigator.language || 'en').trim()
  const short = raw.slice(0, 2).toLowerCase()
  let locale: LocaleCode = DEFAULT_LOCALE
  if (isLocale(raw)) locale = raw
  else if (raw.toLowerCase() === 'zh-cn' || raw.toLowerCase() === 'zh-hans') locale = 'zh-CN'
  else if (raw.toLowerCase() === 'zh-tw' || raw.toLowerCase() === 'zh-hk' || raw.toLowerCase() === 'zh-hant')
    locale = 'zh-TW'
  else if (raw.toLowerCase() === 'pt-br') locale = 'pt-BR'
  else {
    const hit = (
      [
        'en',
        'ja',
        'ko',
        'es',
        'fr',
        'de',
        'it',
        'pt',
        'ru',
        'ar',
        'hi',
        'th',
        'vi',
        'id',
        'ms',
        'tr',
        'pl',
        'nl',
        'sv',
        'da',
        'fi',
        'no',
        'cs',
        'el',
        'he',
        'hu',
        'ro',
        'uk',
        'bn',
        'tl',
        'fa',
        'ur',
        'sw',
      ] as LocaleCode[]
    ).find((c) => c === short || c.startsWith(short))
    if (hit) locale = hit
  }
  return {
    country: 'XX',
    locale,
    currency: localeMeta(locale).currency,
  }
}

/** Resolve language + currency from visitor IP (multiple free endpoints). */
export async function detectGeoFromIp(): Promise<GeoProfile> {
  // 1) ipapi.co
  const a = await fetchJson('https://ipapi.co/json/')
  if (a && typeof a.country_code === 'string') {
    return fromCountry(
      a.country_code,
      typeof a.city === 'string' ? a.city : undefined,
      typeof a.ip === 'string' ? a.ip : undefined,
    )
  }

  // 2) ipwho.is
  const b = await fetchJson('https://ipwho.is/')
  if (b && b.success !== false && typeof b.country_code === 'string') {
    return fromCountry(
      b.country_code,
      typeof b.city === 'string' ? b.city : undefined,
      typeof b.ip === 'string' ? b.ip : undefined,
    )
  }

  // 3) geojs
  const c = await fetchJson('https://get.geojs.io/v1/ip/geo.json')
  if (c && typeof c.country_code === 'string') {
    return fromCountry(
      c.country_code,
      typeof c.city === 'string' ? c.city : undefined,
      typeof c.ip === 'string' ? c.ip : undefined,
    )
  }

  // 4) browser language (currency from locale default) if all IP APIs fail
  try {
    return fromBrowser()
  } catch {
    return FALLBACK
  }
}
