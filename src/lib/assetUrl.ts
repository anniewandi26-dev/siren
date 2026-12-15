/** Standalone HTML embed: local paths → data URIs when exported. */
declare global {
  interface Window {
    __SIREN_ASSETS__?: Record<string, string>
    __SIREN_PRODUCTS__?: unknown[]
  }
}

export function assetUrl(path: string | null | undefined): string {
  if (!path) return ''
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path
  const map = typeof window !== 'undefined' ? window.__SIREN_ASSETS__ : undefined
  if (map?.[path]) return map[path]
  const key = path.startsWith('/') ? path : `/${path}`
  if (map?.[key]) return map[key]
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}
