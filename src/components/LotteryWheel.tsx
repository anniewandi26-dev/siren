import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import type { Product } from '../data/seedProducts'
import { westernCastImage } from '../data/ageGateLooks'
import { useI18n } from '../i18n/I18nContext'
import { SITE_TIMING } from '../lib/siteTiming'

export type WheelPrize =
  | { type: 'product'; id: string; label: string; image: string | null; product: Product }
  | { type: 'miss'; id: string; label: string; image: null }

type Props = {
  open: boolean
  products: Product[]
  onClose: () => void
  onWinProduct?: (prize: Extract<WheelPrize, { type: 'product' }>) => void
  onOpenPrizes?: () => void
}

const SPIN_MS = SITE_TIMING.LOTTERY_SPIN_MS
const CHANCES = 3
const FIREWORKS_MS = SITE_TIMING.LOTTERY_FIREWORKS_MS
/** Win wedges — obsidian / antique gold alternating */
const SEG_WIN = ['#8a7040', '#1a1e28', '#c6a46a', '#10131a', '#a8884e', '#161b24']
const SEG_MISS = '#0b0d12'
const BURST_COLORS = ['#c6a46a', '#e6d3a8', '#f4efe6', '#fff7f2', '#8a7040', '#ffd6a5']

function shortName(name: string) {
  const cleaned = name
    .replace(/^FEE ET MOI\s*-?\s*/i, '')
    .replace(/^PRETTY LOVE\s*-?\s*/i, '')
    .replace(/^MIZZZEE\s*-?\s*/i, '')
    .trim()
  // Keep wheel labels short so they stay inside each wedge
  return cleaned.length > 7 ? `${cleaned.slice(0, 6)}…` : cleaned || name.slice(0, 6)
}

function makeBursts() {
  return Array.from({ length: 28 }, (_, i) => {
    const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.2
    const dist = 90 + (i % 5) * 28
    return {
      id: i,
      x: `${50 + Math.cos(angle) * (8 + (i % 4) * 6)}%`,
      y: `${42 + Math.sin(angle) * (6 + (i % 3) * 5)}%`,
      tx: `${Math.cos(angle) * dist}px`,
      ty: `${Math.sin(angle) * dist - 40}px`,
      color: BURST_COLORS[i % BURST_COLORS.length],
      delay: `${(i % 7) * 0.08}s`,
      size: 6 + (i % 4) * 2,
    }
  })
}

function indexAtPointer(rotationDeg: number, segmentDeg: number, count: number) {
  const mod = ((rotationDeg % 360) + 360) % 360
  const atTop = (360 - mod) % 360
  return Math.min(count - 1, Math.floor(atTop / segmentDeg) % count)
}

export function LotteryWheel({ open, products, onClose, onWinProduct, onOpenPrizes }: Props) {
  const { t, productName } = useI18n()

  const prizes = useMemo<WheelPrize[]>(() => {
    const lingerie = products.filter((p) => p.category === 'Lingerie').slice(0, 4)
    const others = products.filter((p) => p.category !== 'Lingerie').slice(0, 4)
    const picks = [...lingerie, ...others].slice(0, 5)
    const productPrizes: WheelPrize[] = picks.map((p) => ({
      type: 'product',
      id: `p-${p.id}`,
      label: shortName(productName(p.name)),
      image: westernCastImage(p),
      product: p,
    }))
    const misses: WheelPrize[] = [
      { type: 'miss', id: 'miss-1', label: t('missThanks'), image: null },
      { type: 'miss', id: 'miss-2', label: t('missNone'), image: null },
      { type: 'miss', id: 'miss-3', label: t('missAgain'), image: null },
    ]
    return [
      ...productPrizes.slice(0, 2),
      misses[0],
      ...productPrizes.slice(2, 4),
      misses[1],
      ...productPrizes.slice(4, 5),
      misses[2],
    ].slice(0, 8)
  }, [products, t, productName])

  const bursts = useMemo(() => makeBursts(), [])
  const [chances, setChances] = useState(CHANCES)
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState<WheelPrize | null>(null)
  const [wins, setWins] = useState<Extract<WheelPrize, { type: 'product' }>[]>([])
  const [showFireworks, setShowFireworks] = useState(false)

  useEffect(() => {
    if (!open) {
      setShowFireworks(false)
      return
    }
    setShowFireworks(true)
    const tmr = window.setTimeout(() => setShowFireworks(false), FIREWORKS_MS)
    return () => window.clearTimeout(tmr)
  }, [open])

  useEffect(() => {
    if (!open) return
    const block = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    window.addEventListener('keydown', block, true)
    return () => window.removeEventListener('keydown', block, true)
  }, [open])

  if (!open) return null

  const count = Math.max(prizes.length, 1)
  const seg = 360 / count

  const spin = () => {
    if (spinning || chances <= 0 || prizes.length === 0) return
    setResult(null)
    setSpinning(true)

    const productIndexes = prizes
      .map((p, i) => (p.type === 'product' ? i : -1))
      .filter((i) => i >= 0)
    const mustWin = wins.length === 0 && chances === 1 && productIndexes.length > 0
    const index = mustWin
      ? productIndexes[Math.floor(Math.random() * productIndexes.length)]
      : Math.floor(Math.random() * count)

    const targetCenter = index * seg + seg / 2
    const extraTurns = 6 + Math.floor(Math.random() * 3)
    const currentMod = ((rotation % 360) + 360) % 360
    const delta = (360 - targetCenter - currentMod + 360) % 360
    const next = rotation + extraTurns * 360 + delta

    setRotation(next)

    window.setTimeout(() => {
      const landed = indexAtPointer(next, seg, count)
      let prize = prizes[landed]
      if (mustWin && prize.type !== 'product') {
        prize = prizes[index]
      }
      setResult(prize)
      if (prize.type === 'product') {
        setWins((w) => [...w, prize])
        onWinProduct?.(prize)
      }
      setChances((c) => c - 1)
      setSpinning(false)
    }, SPIN_MS)
  }

  const gradient = prizes
    .map((p, i) => {
      const color = p.type === 'miss' ? SEG_MISS : SEG_WIN[i % SEG_WIN.length]
      return `${color} ${i * seg}deg ${(i + 1) * seg}deg`
    })
    .join(', ')

  return (
    <div className="lottery-overlay" role="dialog" aria-modal="true" aria-label={t('lotteryKicker')}>
      {showFireworks && (
        <div className="lottery-fireworks" aria-hidden>
          <div className="lottery-firework-flash" />
          {bursts.map((b) => (
            <span
              key={b.id}
              className="lottery-spark"
              style={
                {
                  left: b.x,
                  top: b.y,
                  width: b.size,
                  height: b.size,
                  background: b.color,
                  boxShadow: `0 0 10px ${b.color}`,
                  animationDelay: b.delay,
                  ['--tx']: b.tx,
                  ['--ty']: b.ty,
                } as CSSProperties
              }
            />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <i
              key={`fall-${i}`}
              className="lottery-fall"
              style={{
                left: `${6 + ((i * 17) % 88)}%`,
                animationDelay: `${0.1 + (i % 6) * 0.12}s`,
                background: BURST_COLORS[i % BURST_COLORS.length],
              }}
            />
          ))}
        </div>
      )}

      <div className="lottery-panel rise" onClick={(e) => e.stopPropagation()}>
        <p className="lottery-kicker">{t('lotteryKicker')}</p>
        <h2>{t('lotteryTitle')}</h2>
        <p className="lottery-forced-hint">{t('lotteryForced')}</p>

        <div className="lottery-chances">
          {t('lotteryLeft')} <strong>{chances}</strong> / {CHANCES}
        </div>

        <div className="lottery-stage">
          <div className="lottery-pointer" aria-hidden />
          <div
            className={`lottery-wheel ${spinning ? 'is-spinning' : ''}`}
            style={{
              background: `conic-gradient(from 0deg, ${gradient})`,
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? `transform ${SPIN_MS}ms cubic-bezier(0.08, 0.82, 0.08, 1)`
                : 'none',
            }}
          >
            {prizes.map((p, i) => (
              <div
                key={p.id}
                className={`lottery-label ${p.type === 'miss' ? 'is-miss' : 'is-product'}`}
                style={{ transform: `rotate(${i * seg + seg / 2}deg)` }}
              >
                <div
                  className="lottery-cell"
                  title={p.type === 'product' ? productName(p.product.name) : p.label}
                >
                  {p.type === 'product' && p.image ? (
                    <img src={p.image} alt="" className="lottery-cell-img" />
                  ) : (
                    <span className="lottery-cell-miss-icon" aria-hidden>
                      ×
                    </span>
                  )}
                  <span className="lottery-cell-name">
                    {p.type === 'product' ? shortName(productName(p.product.name)) : p.label}
                  </span>
                </div>
              </div>
            ))}
            <div className="lottery-hub" aria-hidden>
              <span className="lottery-hub-mark">
                <em>SI</em>
                <i>REN</i>
              </span>
            </div>
          </div>
        </div>

        {chances > 0 ? (
          <button
            type="button"
            className="btn btn-primary lottery-spin"
            onClick={spin}
            disabled={spinning}
          >
            {spinning ? t('lotterySpinning') : t('lotteryStart')}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary lottery-spin"
            onClick={() => {
              onClose()
              onOpenPrizes?.()
            }}
          >
            {t('lotteryToPrizes')}
          </button>
        )}

        {result && result.type === 'miss' && chances > 0 && (
          <div className="lottery-result is-miss">
            <p>{t('lotteryResult')}</p>
            <strong>{t('lotteryMiss', { label: result.label })}</strong>
            <span>{chances === 1 ? t('lotteryLastSure') : t('lotteryTryAgain')}</span>
          </div>
        )}

        {result && result.type === 'product' && chances > 0 && (
          <div className="lottery-result is-win">
            <p>{t('lotteryWin')}</p>
            <strong>{productName(result.product.name)}</strong>
            {result.image && <img src={result.image} alt="" />}
            <span>{t('lotteryWinHint')}</span>
          </div>
        )}

        {wins.length > 0 && chances > 0 && (
          <div className="lottery-wins">
            <p>{t('lotteryWinsTitle')}</p>
            <ul>
              {wins.map((w, i) => (
                <li key={`${w.id}-${i}`}>{productName(w.product.name)}</li>
              ))}
            </ul>
          </div>
        )}

        {chances <= 0 && !spinning && (
          <div className="lottery-result is-win">
            <p>{t('lotteryDone')}</p>
            <strong>
              {wins.length > 0
                ? t('lotteryWonCount', { n: wins.length })
                : t('lotteryGoPrizes')}
            </strong>
            {wins.length > 0 && (
              <ul className="lottery-done-list">
                {wins.map((w, i) => (
                  <li key={`${w.id}-done-${i}`}>{productName(w.product.name)}</li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className="btn btn-primary lottery-claim-btn"
              onClick={() => {
                onClose()
                onOpenPrizes?.()
              }}
            >
              {t('lotteryEnterPrizes')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
