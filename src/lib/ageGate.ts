/** Permanent 18+ gate: never remember consent across visits/refreshes. */

const STORAGE_KEYS = ['lure-age', 'ageOk', 'age_verified', 'adult-confirmed'] as const

export function clearAgeConsent() {
  try {
    for (const key of STORAGE_KEYS) {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    }
  } catch {
    /* private mode / blocked storage */
  }
}

/** Call once on boot so every visitor starts at the 18+ page. */
export function enforceAgeGateOnEveryVisit(onReset: () => void) {
  clearAgeConsent()
  onReset()

  const reset = () => {
    clearAgeConsent()
    onReset()
  }

  // Back/forward cache can restore a "already entered" page — force gate again
  const onPageShow = (e: PageTransitionEvent) => {
    if (e.persisted) reset()
  }

  // New tab focus after long leave still OK; refresh / reopen always hits clearAgeConsent via boot.
  // Re-assert gate when the document becomes visible after being discarded (mobile).
  const onVisibility = () => {
    if (document.visibilityState === 'visible') {
      // If the tab was frozen and restored without a full reload, keep current in-memory
      // consent for this active session only. Full reload always restarts at gate.
    }
  }

  window.addEventListener('pageshow', onPageShow)
  document.addEventListener('visibilitychange', onVisibility)

  return () => {
    window.removeEventListener('pageshow', onPageShow)
    document.removeEventListener('visibilitychange', onVisibility)
  }
}
