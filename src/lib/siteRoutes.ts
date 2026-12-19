import { markNavHandoff } from './navHandoff'

/** Same SPA, deep-linked into a new browser tab — no extra HTML files. */

export type RouteTarget =
  | { view: 'home' }
  | { view: 'shop'; category?: string }
  | { view: 'prizes' }

const VIEW_KEY = 'v'
const CAT_KEY = 'cat'

export function parseRoute(search = typeof window !== 'undefined' ? window.location.search : ''): RouteTarget {
  const params = new URLSearchParams(search)
  const v = params.get(VIEW_KEY)
  if (v === 'prizes') return { view: 'prizes' }
  if (v === 'shop') {
    const cat = params.get(CAT_KEY)?.trim()
    return cat ? { view: 'shop', category: cat } : { view: 'shop' }
  }
  return { view: 'home' }
}

export function buildRouteUrl(target: RouteTarget): string {
  const url = new URL(window.location.href)
  url.searchParams.delete(VIEW_KEY)
  url.searchParams.delete(CAT_KEY)
  url.hash = ''

  if (target.view === 'shop') {
    url.searchParams.set(VIEW_KEY, 'shop')
    if (target.category) url.searchParams.set(CAT_KEY, target.category)
  } else if (target.view === 'prizes') {
    url.searchParams.set(VIEW_KEY, 'prizes')
  }

  return url.toString()
}

/** Open shop / category / prizes in a new tab; current home tab stays put. */
export function openInNewTab(target: RouteTarget) {
  markNavHandoff()
  const href = buildRouteUrl(target)
  // <a target="_blank"> is more reliable on iOS Safari than window.open alone
  const a = document.createElement('a')
  a.href = href
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  a.remove()
}
