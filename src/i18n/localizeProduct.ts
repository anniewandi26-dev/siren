import type { LocaleCode } from './locales'
import { localizeProductName as applyGlossary } from './productTerms'

/** Localize catalog product title for the visitor locale (IP-driven). */
export function localizeProductName(name: string, locale: LocaleCode): string {
  return applyGlossary(name, locale)
}
