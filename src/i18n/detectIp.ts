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

function profileFromPayload(data: Record<string, unknown> | null): GeoProfile | null {
  if (!data) return null
  const country =
    (typeof data.country_code === 'string' && data.country_code) ||
    (typeof data.country === 'string' && data.country.length === 2 ? data.country : '')
  if (!country) return null
  if (data.success === false) return null
  return fromCountry(
    country,
    typeof data.city === 'string' ? data.city : undefined,
    typeof data.ip === 'string' ? data.ip : undefined,
  )
}

/** Resolve language + currency from visitor IP. Endpoints race so the first valid country wins. */
export async function detectGeoFromIp(): Promise<GeoProfile> {
  const endpoints = [
    'https://ipapi.co/json/',
    'https://ipwho.is/',
    'https://get.geojs.io/v1/ip/geo.json',
    'https://ipinfo.io/json',
  ]

  const winner = await new Promise<GeoProfile | null>((resolve) => {
    let left = endpoints.length
    let settled = false
    for (const url of endpoints) {
      void fetchJson(url).then((data) => {
        if (settled) return
        const profile = profileFromPayload(data)
        if (profile) {
          settled = true
          resolve(profile)
          return
        }
        left -= 1
        if (left <= 0) resolve(null)
      })
    }
  })

  if (winner) return winner

  try {
    return fromBrowser()
  } catch {
    return FALLBACK
  }
}
