import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { assetUrl } from '../lib/assetUrl'
import { isAppleSafari, openCurrentPageInSafari } from '../lib/safariDetect'
import { BrandMark } from './BrandMark'
import { UpdateRemark } from './UpdateRemark'

/** Lingerie-only wall behind the Safari gate (local + catalog shots). */
const LINGERIE_WALL = [
  assetUrl('/images/looks/01.jpg'),
  assetUrl('/images/looks/02.jpg'),
  assetUrl('/images/looks/03.jpg'),
  assetUrl('/images/looks/04.jpg'),
  assetUrl('/images/looks/05.jpg'),
  assetUrl('/images/looks/06.jpg'),
  assetUrl('/images/looks/07.jpg'),
  assetUrl('/images/looks/08.jpg'),
  assetUrl('/images/western/w5.jpg'),
  assetUrl('/images/western/w6.jpg'),
  assetUrl('/images/intro/02.jpg'),
  assetUrl('/images/intro/05.jpg'),
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/TNY7834M01/out-500x500.jpg',
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/KP-1402266345/out1-500x500.jpg',
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/KP-1402266821/out1-500x500.jpg',
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/6977890239473/out1-500x500.jpg',
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie2/6977890237851/out1-500x500.jpg',
  'https://www.mixsextoy.com/image/cache/catalog/Sextoy-Product/Sexy-Lingerie/6976309827072/out1-500x500.jpg',
]

/**
 * Non-dismissible Safari preference gate.
 * Hidden only when the visitor is already in Apple Safari.
 * Language follows IP / manual locale via t().
 */
export function SafariGate() {
  const { t, ready } = useI18n()
  const [blocked] = useState(() => !isAppleSafari())
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!blocked) return
    const lock = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    window.addEventListener('keydown', lock, true)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', lock, true)
      document.body.style.overflow = prev
    }
  }, [blocked])

  if (!blocked) return null

  return (
    <div
      className="safari-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="safari-gate-title"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="safari-gate-wall" aria-hidden>
        {LINGERIE_WALL.map((src, i) => (
          <figure key={`${src}-${i}`} className="safari-gate-tile" style={{ animationDelay: `${(i % 9) * 0.12}s` }}>
            <img src={src} alt="" loading="eager" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="safari-gate-veil" aria-hidden />

      <div className="safari-gate-card">
        <BrandMark variant="panel" as="div" />
        {ready ? (
          <>
            <p className="safari-gate-kicker">{t('safariGateKicker')}</p>
            <h2 id="safari-gate-title">{t('safariGateTitle')}</h2>
            <p className="safari-gate-body">{t('safariGateBody')}</p>
            <p className="safari-gate-note">{t('safariGateNote')}</p>
            <button
              type="button"
              className="btn btn-primary safari-gate-btn"
              onClick={() => {
                const r = openCurrentPageInSafari()
                setCopied(Boolean(r.copied || r.attempted))
              }}
            >
              {t('safariGateBtn')}
            </button>
            {copied && <p className="safari-gate-copy">{t('safariGateCopyHint')}</p>}
            <UpdateRemark />
          </>
        ) : (
          <p className="safari-gate-copy">…</p>
        )}
      </div>
    </div>
  )
}
