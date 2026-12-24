/** True only for real Apple Safari (iPhone / iPad / Mac). Everything else must see the gate. */
export function isAppleSafari(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  const vendor = navigator.vendor || ''

  // In-app / alternate browsers (must show gate)
  if (/MicroMessenger|Weibo|QQ\/|Telegram|TgWebView/i.test(ua)) return false
  if (
    /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|SamsungBrowser|Instagram|FBAN|FBAV|Line\//i.test(
      ua,
    )
  ) {
    return false
  }

  // Desktop Chromium / Firefox / Edge / Opera / Android — never Safari
  if (/Chrome\/|CriOS\/|Edg\/|OPR\/|Firefox\/|Android/i.test(ua)) return false

  const isIOS = /iPhone|iPad|iPod/i.test(ua)
  // iPadOS 13+ may report as Macintosh + touch
  const isIPadDesktopUa = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1
  const isMac = /Macintosh/i.test(ua) && !isIPadDesktopUa
  const hasSafari = /Safari/i.test(ua)
  const appleVendor = /Apple/i.test(vendor)

  if ((isIOS || isIPadDesktopUa) && hasSafari) return true
  if (isMac && hasSafari && appleVendor) return true

  return false
}

function copyText(text: string): boolean {
  try {
    if (typeof window !== 'undefined' && window.isSecureContext && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '0'
    ta.style.left = '0'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    ta.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/** Prefer Safari for http + https. Falls back to copying the URL. */
export function openCurrentPageInSafari(): { attempted: boolean; copied: boolean } {
  const href = window.location.href
  const ua = navigator.userAgent || ''
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1)
  let attempted = false

  if (isIOS) {
    const m = href.match(/^(https?):\/\/(.*)$/i)
    if (m) {
      attempted = true
      // Scheme used by many iOS in-app browsers to hand off to Safari
      window.location.href = `x-safari-${m[1].toLowerCase()}://${m[2]}`
    }
  }

  const copied = copyText(href)
  return { attempted, copied }
}
