const HANDOFF_KEY = 'siren-nav-handoff'
const TAB_KEY = 'siren-nav-tab'
const MAX_AGE_MS = 120_000

function isShopDeepLink() {
  if (typeof window === 'undefined') return false
  const v = new URLSearchParams(window.location.search).get('v')
  return v === 'shop' || v === 'prizes'
}

/** Call on the homepage tab right before opening a shop tab. */
export function markNavHandoff() {
  try {
    localStorage.setItem(HANDOFF_KEY, String(Date.now()))
  } catch {
    /* private mode */
  }
}

/**
 * True when this tab was opened from in-site nav (shop deep link),
 * so we show catalog content instead of re-running 18+ / intro.
 */
export function isInSiteShopHandoff() {
  if (!isShopDeepLink()) return false
  try {
    if (sessionStorage.getItem(TAB_KEY) === '1') return true
    const stamped = Number(localStorage.getItem(HANDOFF_KEY) || 0)
    if (stamped && Date.now() - stamped < MAX_AGE_MS) {
      sessionStorage.setItem(TAB_KEY, '1')
      return true
    }
  } catch {
    /* private mode */
  }
  return false
}
