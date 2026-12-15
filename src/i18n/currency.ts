import { BASE_CURRENCY } from './locales'

/**
 * Approximate FX: 1 MYR → target currency (boutique display rates).
 * Prices in catalog are stored in MYR.
 */
export const MYR_TO: Record<string, number> = {
  MYR: 1,
  USD: 0.22,
  CAD: 0.3,
  GBP: 0.17,
  AUD: 0.34,
  NZD: 0.37,
  EUR: 0.2,
  CNY: 1.58,
  SGD: 0.29,
  TWD: 7.1,
  HKD: 1.72,
  MOP: 1.77,
  JPY: 33.5,
  KRW: 300,
  MXN: 4.4,
  ARS: 220,
  COP: 900,
  CLP: 210,
  BRL: 1.25,
  RUB: 20,
  UAH: 9.1,
  AED: 0.81,
  SAR: 0.83,
  EGP: 10.8,
  QAR: 0.8,
  KWD: 0.068,
  INR: 18.5,
  THB: 7.5,
  VND: 5600,
  IDR: 3500,
  BND: 0.29,
  TRY: 7.6,
  PLN: 0.88,
  SEK: 2.3,
  DKK: 1.5,
  NOK: 2.35,
  CZK: 5.1,
  ILS: 0.8,
  HUF: 80,
  RON: 1.0,
  BDT: 26,
  PHP: 12.5,
  IRR: 9200,
  PKR: 61,
  KES: 28,
  TZS: 580,
  UGX: 820,
  CHF: 0.19,
}

const ZERO_DECIMAL = new Set(['JPY', 'KRW', 'VND', 'IDR', 'CLP', 'COP', 'HUF', 'IRR', 'UGX', 'TZS'])

export function convertFromMyr(amountMyr: number, currency: string): number {
  const rate = MYR_TO[currency] ?? MYR_TO.USD
  const raw = amountMyr * rate
  if (ZERO_DECIMAL.has(currency)) return Math.round(raw)
  return Math.round(raw * 100) / 100
}

export function formatMoney(
  amountMyr: number | null | undefined,
  currency: string,
  locale: string,
): string {
  if (amountMyr == null || Number.isNaN(amountMyr)) return '—'
  const value = convertFromMyr(amountMyr, currency || BASE_CURRENCY)
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency || BASE_CURRENCY,
      maximumFractionDigits: ZERO_DECIMAL.has(currency) ? 0 : 2,
      minimumFractionDigits: ZERO_DECIMAL.has(currency) ? 0 : 2,
    }).format(value)
  } catch {
    return `${currency} ${value.toFixed(ZERO_DECIMAL.has(currency) ? 0 : 2)}`
  }
}
