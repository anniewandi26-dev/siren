import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n/I18nContext'

type PanelPos = { top: number; left: number; width: number }

export function LanguageSwitcher() {
  const { locale, currency, country, manual, t, setLocaleManual, resetToIp, locales, ready } =
    useI18n()
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<PanelPos | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const current = locales.find((l) => l.code === locale)

  const placePanel = () => {
    const btn = btnRef.current
    if (!btn) return
    const r = btn.getBoundingClientRect()
    const width = Math.min(320, Math.max(240, window.innerWidth - 24))
    let left = r.right - width
    if (left < 12) left = 12
    if (left + width > window.innerWidth - 12) left = window.innerWidth - width - 12
    let top = r.bottom + 8
    const maxH = Math.min(window.innerHeight * 0.7, 448)
    if (top + Math.min(maxH, 280) > window.innerHeight - 12) {
      top = Math.max(12, r.top - 8 - Math.min(maxH, 280))
    }
    setPos({ top, left, width })
  }

  useLayoutEffect(() => {
    if (!open) {
      setPos(null)
      return
    }
    placePanel()
    const onReposition = () => placePanel()
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const t = e.target
      if (!(t instanceof Node)) return
      if (rootRef.current?.contains(t)) return
      if (panelRef.current?.contains(t)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('touchstart', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('touchstart', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (code: typeof locale) => {
    setLocaleManual(code)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className={`lang-switch ${open ? 'is-open' : ''}`} dir="ltr">
      <button
        ref={btnRef}
        type="button"
        className="lang-switch-btn"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={(e) => {
          e.stopPropagation()
          setOpen((v) => !v)
        }}
      >
        <span className="lang-switch-code">{locale}</span>
        <span className="lang-switch-cur">{currency}</span>
      </button>
      {open &&
        pos &&
        createPortal(
          <div
            ref={panelRef}
            className="lang-switch-panel lang-switch-panel--portal"
            role="listbox"
            aria-label={t('language')}
            dir="ltr"
            style={{ top: pos.top, left: pos.left, width: pos.width }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="lang-switch-meta">
              <strong>{t('language')}</strong>
              <span>
                {ready ? `${t('autoByIp')} · ${country} · ${currency}` : '…'}
                {manual ? ' · manual' : ''}
              </span>
              {manual && (
                <button
                  type="button"
                  className="lang-reset"
                  onClick={(e) => {
                    e.stopPropagation()
                    resetToIp()
                    setOpen(false)
                  }}
                >
                  IP
                </button>
              )}
            </div>
            <div className="lang-switch-list">
              {locales.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  role="option"
                  aria-selected={l.code === locale}
                  className={l.code === locale ? 'is-active' : ''}
                  onClick={(e) => {
                    e.stopPropagation()
                    pick(l.code)
                  }}
                >
                  <em>{l.native}</em>
                  <span>{l.code}</span>
                </button>
              ))}
            </div>
            <p className="lang-switch-foot">
              {current?.native} · {currency}
            </p>
          </div>,
          document.body,
        )}
    </div>
  )
}
