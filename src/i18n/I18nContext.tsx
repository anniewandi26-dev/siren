import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { formatMoney } from './currency'
import { detectGeoFromIp, type GeoProfile } from './detectIp'
import {
  DEFAULT_LOCALE,
  localeMeta,
  LOCALES,
  type LocaleCode,
} from './locales'
import { localizeProductName } from './localizeProduct'
import { productBlurb } from './productBlurb'
import { translate, type MessageKey } from './messages'

type I18nValue = {
  ready: boolean
  locale: LocaleCode
  currency: string
  country: string
  manual: boolean
  geo: GeoProfile | null
  t: (key: MessageKey, vars?: Record<string, string | number>) => string
  formatPrice: (amountMyr: number | null | undefined) => string
  productName: (name: string) => string
  productDesc: () => string
  setLocaleManual: (code: LocaleCode) => void
  resetToIp: () => void
  locales: typeof LOCALES
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [locale, setLocale] = useState<LocaleCode>(DEFAULT_LOCALE)
  const [currency, setCurrency] = useState('USD')
  const [country, setCountry] = useState('US')
  const [manual, setManual] = useState(false)
  const [geo, setGeo] = useState<GeoProfile | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      // 每次打开页面：语言 + 货币强制按 IP
      const profile = await detectGeoFromIp()
      if (cancelled) return
      setGeo(profile)
      setCountry(profile.country)
      setLocale(profile.locale)
      setCurrency(profile.currency)
      setManual(false)
      document.documentElement.lang = profile.locale
      document.documentElement.dir = localeMeta(profile.locale).dir
      setReady(true)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.lang = locale
    document.documentElement.dir = localeMeta(locale).dir
  }, [locale, ready])

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => translate(locale, key, vars),
    [locale],
  )

  const formatPrice = useCallback(
    (amountMyr: number | null | undefined) => formatMoney(amountMyr, currency, locale),
    [currency, locale],
  )

  const productName = useCallback((name: string) => localizeProductName(name, locale), [locale])
  const productDesc = useCallback(() => productBlurb(locale), [locale])

  const setLocaleManual = useCallback((code: LocaleCode) => {
    const meta = localeMeta(code)
    setLocale(code)
    setManual(true)
    // 手动换语言 → 货币跟着该语言默认货币一起换
    setCurrency(meta.currency)
    document.documentElement.lang = code
    document.documentElement.dir = meta.dir
  }, [])

  const resetToIp = useCallback(() => {
    if (geo) {
      const meta = localeMeta(geo.locale)
      setLocale(geo.locale)
      setCurrency(geo.currency)
      setCountry(geo.country)
      document.documentElement.lang = geo.locale
      document.documentElement.dir = meta.dir
    }
    setManual(false)
  }, [geo])

  const value = useMemo<I18nValue>(
    () => ({
      ready,
      locale,
      currency,
      country,
      manual,
      geo,
      t,
      formatPrice,
      productName,
      productDesc,
      setLocaleManual,
      resetToIp,
      locales: LOCALES,
    }),
    [
      ready,
      locale,
      currency,
      country,
      manual,
      geo,
      t,
      formatPrice,
      productName,
      productDesc,
      setLocaleManual,
      resetToIp,
    ],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
