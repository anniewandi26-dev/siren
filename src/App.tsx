import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { BrandMark } from './components/BrandMark'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { LotteryWheel } from './components/LotteryWheel'
import { PrizeClaim, type WonPrize } from './components/PrizeClaim'
import { ProductDetail } from './components/ProductDetail'
import { ShopCatalog } from './components/ShopCatalog'
import { UpdateRemark } from './components/UpdateRemark'
import { BRAND } from './brand'
import {
  AGE_BANNER_LOOKS,
  AGE_GATE_LOOKS,
  AGE_SIDE_LOOKS,
  INTRO_FLASH_LOOKS,
  westernCastImage,
} from './data/ageGateLooks'
import { CATEGORIES, loadProducts, type Product } from './data/seedProducts'
import { categoryKey } from './i18n/categories'
import { useI18n } from './i18n/I18nContext'
import type { MessageKey } from './i18n/messages'
import { clearAgeConsent, enforceAgeGateOnEveryVisit } from './lib/ageGate'
import { assetUrl } from './lib/assetUrl'
import { isInSiteShopHandoff } from './lib/navHandoff'
import { openInNewTab, parseRoute, type RouteTarget } from './lib/siteRoutes'
import { LOTTERY_ENABLED, SITE_TIMING } from './lib/siteTiming'

type View = 'home' | 'shop' | 'detail'

const PRIZE_SESSION_KEY = 'siren-won-prizes'

function loadSessionPrizes(): WonPrize[] {
  try {
    const raw = sessionStorage.getItem(PRIZE_SESSION_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as WonPrize[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveSessionPrizes(list: WonPrize[]) {
  try {
    sessionStorage.setItem(PRIZE_SESSION_KEY, JSON.stringify(list))
  } catch {
    /* private mode */
  }
}

const HERO_IMAGE = assetUrl('/images/hero.jpg')
const LOOK_BAND = assetUrl('/images/looks/01.jpg')
const MOOD_ROOMS = [
  { name: 'Lingerie', titleKey: 'moodLingerie' as MessageKey, hintKey: 'hintSheer' as MessageKey, image: assetUrl('/images/looks/04.jpg') },
  { name: 'For Her', titleKey: 'moodForHer' as MessageKey, hintKey: 'hintSoft' as MessageKey, image: assetUrl('/images/looks/02.jpg') },
  { name: 'For Him', titleKey: 'moodForHim' as MessageKey, hintKey: 'hintPrivate' as MessageKey, image: assetUrl('/images/western/w3.jpg') },
  { name: 'Couples', titleKey: 'moodCouples' as MessageKey, hintKey: 'hintShared' as MessageKey, image: assetUrl('/images/looks/08.jpg') },
] as const
const SHOP_BANNER = assetUrl('/images/looks/01.jpg')

export default function App() {
  const { t, productName, formatPrice, ready } = useI18n()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const bootHandoff = isInSiteShopHandoff()
  const bootRoute = parseRoute()
  const [view, setView] = useState<View>(bootHandoff && bootRoute.view === 'shop' ? 'shop' : 'home')
  const [selected, setSelected] = useState<Product | null>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(
    bootHandoff && bootRoute.view === 'shop' && bootRoute.category ? bootRoute.category : 'All',
  )
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Cold visits still start at 18+. In-site shop tabs skip re-entry.
  const [ageOk, setAgeOk] = useState(bootHandoff)
  const [introPlaying, setIntroPlaying] = useState(false)
  const [introIndex, setIntroIndex] = useState(0)
  const [lotteryOpen, setLotteryOpen] = useState(false)
  const [lotteryShown, setLotteryShown] = useState(false)
  /** true = 闪图结束，主页 Hero 已在屏幕上 */
  const [homeReady, setHomeReady] = useState(bootHandoff)
  const [wonPrizes, setWonPrizes] = useState<WonPrize[]>(() => loadSessionPrizes())
  const [prizeOpen, setPrizeOpen] = useState(false)
  const lotteryTimerRef = useRef<number | null>(null)
  const homeVisibleAtRef = useRef<number | null>(null)
  const deepLinkRef = useRef<RouteTarget>(parseRoute())
  const deepLinkAppliedRef = useRef(false)

  const applyDeepLink = (route: RouteTarget) => {
    if (route.view === 'shop') {
      if (route.category) setCategory(route.category)
      else setCategory('All')
      setView('shop')
      setPrizeOpen(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    if (route.view === 'prizes') {
      setView('shop')
      setPrizeOpen(true)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const introSlides = useMemo(() => [...INTRO_FLASH_LOOKS], [])

  const clearLotteryTimer = () => {
    if (lotteryTimerRef.current != null) {
      window.clearTimeout(lotteryTimerRef.current)
      lotteryTimerRef.current = null
    }
  }

  useEffect(() => {
    if (isInSiteShopHandoff()) {
      const route = parseRoute()
      deepLinkRef.current = route
      deepLinkAppliedRef.current = true
      setAgeOk(true)
      setHomeReady(true)
      setIntroPlaying(false)
      applyDeepLink(route)
      return
    }
    return enforceAgeGateOnEveryVisit(() => {
      clearLotteryTimer()
      homeVisibleAtRef.current = null
      setAgeOk(false)
      setIntroPlaying(false)
      setIntroIndex(0)
      setHomeReady(false)
      setView('home')
      setSelected(null)
      setMenuOpen(false)
      setLotteryOpen(false)
      setLotteryShown(false)
      setWonPrizes(loadSessionPrizes())
      setPrizeOpen(false)
      deepLinkRef.current = parseRoute()
      deepLinkAppliedRef.current = false
    })
  }, [])

  useEffect(() => {
    saveSessionPrizes(wonPrizes)
  }, [wonPrizes])

  // LOCKED FOREVER: 进入主页面才开始数 7 秒 → 再出抽奖。不从 18+ / 闪图起算。
  // TEMP: LOTTERY_ENABLED=false 时整段不跑（用户要求暂时拿掉幸运抽奖）。
  useEffect(() => {
    if (!LOTTERY_ENABLED) {
      clearLotteryTimer()
      homeVisibleAtRef.current = null
      setLotteryOpen(false)
      return
    }

    const onMainHome = ageOk && homeReady && view === 'home' && !lotteryShown

    if (!onMainHome) {
      clearLotteryTimer()
      homeVisibleAtRef.current = null
      return
    }

    const startedAt = Date.now()
    homeVisibleAtRef.current = startedAt
    clearLotteryTimer()

    lotteryTimerRef.current = window.setTimeout(() => {
      // 二次校验：必须仍停在主页，且确实过了 7 秒
      if (homeVisibleAtRef.current !== startedAt) return
      if (Date.now() - startedAt < SITE_TIMING.LOTTERY_DELAY_MS - 50) return
      setLotteryOpen(true)
      setLotteryShown(true)
      lotteryTimerRef.current = null
    }, SITE_TIMING.LOTTERY_DELAY_MS)

    return () => clearLotteryTimer()
  }, [ageOk, homeReady, view, lotteryShown])

  useEffect(() => {
    loadProducts().then((list) => {
      setProducts(list)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 18+ 后：一大张商品稳稳显示，再换下一张（不闪），5 张后进主页再开始 7 秒抽奖
  useEffect(() => {
    if (!introPlaying) return
    if (introIndex >= introSlides.length) {
      setIntroPlaying(false)
      setHomeReady(true)
      if (!deepLinkAppliedRef.current) {
        deepLinkAppliedRef.current = true
        const route = deepLinkRef.current
        if (route.view !== 'home') applyDeepLink(route)
      }
      return
    }
    const t = window.setTimeout(() => {
      setIntroIndex((i) => i + 1)
    }, SITE_TIMING.INTRO_FLASH_MS)
    return () => window.clearTimeout(t)
  }, [introPlaying, introIndex, introSlides.length])

  const featured = useMemo(() => {
    const arrivals = products.filter((p) => p.newArrival)
    if (arrivals.length) return arrivals.slice(0, 8)
    const lingerie = products.filter((p) => p.category === 'Lingerie').slice(0, 4)
    const rest = products.filter((p) => p.category !== 'Lingerie').slice(0, 8 - lingerie.length)
    return [...lingerie, ...rest].slice(0, 8)
  }, [products])

  const goShop = (cat?: string) => {
    if (cat) setCategory(cat)
    else setCategory('All')
    setView('shop')
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /** Marked header CTAs: new tab with the same SPA, home tab stays. */
  const openShopTab = (cat?: string) => {
    setMenuOpen(false)
    openInNewTab(cat ? { view: 'shop', category: cat } : { view: 'shop' })
  }

  const openPrizes = () => {
    setMenuOpen(false)
    setPrizeOpen(true)
  }

  const openProduct = (p: Product) => {
    setSelected(p)
    setView('detail')
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addToCart = () => setCartCount((c) => c + 1)

  if (!ready) {
    return (
      <div className="age-gate" aria-busy="true">
        <div className="age-gate-shell">
          <BrandMark variant="panel" as="div" />
        </div>
      </div>
    )
  }

  if (!ageOk) {
    return (
      <div className="age-gate">
        <div className="age-lang-bar">
          <LanguageSwitcher />
        </div>

        {/* Same look photos as living wall — dimmed atmosphere, not new assets */}
        <div className="age-wall" aria-hidden>
          {[...AGE_GATE_LOOKS, ...AGE_BANNER_LOOKS].map((look, i) => (
            <div
              key={`wall-${look.image}-${i}`}
              className="age-wall-tile"
              style={{
                backgroundImage: `url(${look.image})`,
                animationDelay: `${(i % 6) * 0.35}s`,
              }}
            />
          ))}
        </div>
        <div className="age-veil" aria-hidden />
        <div className="age-bloom age-bloom--a" aria-hidden />
        <div className="age-bloom age-bloom--b" aria-hidden />

        <div className="age-gate-shell">
          <section className="age-stage">
            <figure className="age-float age-float--her age-anim" style={{ animationDelay: '0.1s' }}>
              <img src={AGE_SIDE_LOOKS[0].image} alt={productName(AGE_SIDE_LOOKS[0].name)} />
              <figcaption>{productName(AGE_SIDE_LOOKS[0].name)}</figcaption>
            </figure>

            <div className="age-invite age-anim" style={{ animationDelay: '0.18s' }}>
              <p className="age-invite-kicker">{t('ageKicker')}</p>
              <BrandMark variant="panel" as="div" />
              <h3>{t('ageEnterTitle')}</h3>
              <p>{t('ageEnterBody')}</p>
              <button
                className="btn btn-primary age-enter-btn"
                type="button"
                onClick={() => {
                  clearAgeConsent()
                  clearLotteryTimer()
                  homeVisibleAtRef.current = null
                  setAgeOk(true)
                  setIntroIndex(0)
                  setLotteryOpen(false)
                  setLotteryShown(false)
                  const route = deepLinkRef.current
                  if (route.view === 'shop' || route.view === 'prizes') {
                    // New-tab shop links: show the requested catalog immediately after 18+
                    setIntroPlaying(false)
                    setHomeReady(true)
                    deepLinkAppliedRef.current = true
                    applyDeepLink(route)
                    return
                  }
                  setHomeReady(false)
                  setIntroPlaying(true)
                  setView('home')
                }}
              >
                {t('ageEnterBtn')}
              </button>
            </div>

            <figure className="age-float age-float--him age-anim" style={{ animationDelay: '0.26s' }}>
              <img src={AGE_SIDE_LOOKS[1].image} alt={productName(AGE_SIDE_LOOKS[1].name)} />
              <figcaption>{productName(AGE_SIDE_LOOKS[1].name)}</figcaption>
            </figure>
          </section>

          <section className="age-runway" aria-label="Uniform model looks">
            {AGE_GATE_LOOKS.map((look, i) => (
              <figure
                key={look.image}
                className={`age-runway-shot age-runway-shot--${(i % 4) + 1} age-anim`}
                style={{ animationDelay: `${0.32 + i * 0.06}s` }}
              >
                <img src={look.image} alt={productName(look.name)} />
                <figcaption>{productName(look.name)}</figcaption>
              </figure>
            ))}
          </section>

          <section className="age-film" aria-label="Featured products">
            {AGE_BANNER_LOOKS.map((look, i) => (
              <figure
                key={look.image}
                className="age-film-frame age-anim"
                style={{ animationDelay: `${0.85 + i * 0.07}s` }}
              >
                <img src={look.image} alt={productName(look.name)} />
                <figcaption>{productName(look.name)}</figcaption>
              </figure>
            ))}
          </section>

          <div className="age-gate-intro age-anim" style={{ animationDelay: '1.1s' }}>
            <p className="age-kicker">{t('ageKicker')}</p>
            <h2>{t('ageStoryTitle')}</h2>
            <article className="age-story">
              <p>{t('ageStory1')}</p>
              <p>{t('ageStory2')}</p>
            </article>
          </div>
        </div>
      </div>
    )
  }

  if (introPlaying && introIndex < introSlides.length) {
    const slide = introSlides[introIndex]
    return (
      <div className="intro-flash" aria-live="polite">
        <div className="intro-flash-glow" aria-hidden />
        <div className="intro-flash-dust" aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} style={{ ['--i' as string]: String(i) }} />
          ))}
        </div>
        <div className="intro-flash-frame">
          <img
            key={slide.image}
            src={slide.image}
            alt={productName(slide.name)}
            className="intro-flash-img"
          />
          <span className="intro-flash-veil" aria-hidden />
          <span className="intro-flash-beam" aria-hidden />
        </div>
        <div className="intro-flash-meta" key={`meta-${slide.image}`}>
          <BrandMark variant="intro" as="span" />
          <p className="intro-flash-tag">{t(categoryKey(slide.category))}</p>
          <p className="intro-flash-title">{productName(slide.name)}</p>
          <p className="intro-flash-price">{formatPrice(slide.price)}</p>
          <div className="intro-flash-progress">
            <span>
              {introIndex + 1} / {introSlides.length}
            </span>
            <div className="intro-flash-dots" aria-hidden>
              {introSlides.map((_, i) => (
                <i
                  key={i}
                  className={
                    i === introIndex ? 'is-active' : i < introIndex ? 'is-done' : ''
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {LOTTERY_ENABLED ? (
        <LotteryWheel
          open={lotteryOpen}
          products={products}
          onClose={() => {
            // 仅抽完后从「进入奖品页」调用，不允许主动关掉
            setLotteryOpen(false)
          }}
          onOpenPrizes={() => setPrizeOpen(true)}
          onWinProduct={(prize) => {
            setWonPrizes((list) => [
              {
                key: `${prize.product.id}-${Date.now()}`,
                product: prize.product,
                image: prize.image,
                claimed: false,
              },
              ...list,
            ])
          }}
        />
      ) : null}

      <PrizeClaim
        open={prizeOpen}
        prizes={wonPrizes}
        onClose={() => setPrizeOpen(false)}
        onClaim={(key) => {
          setWonPrizes((list) =>
            list.map((p) =>
              p.key === key ? { ...p, claimed: true, claimedAt: new Date().toISOString() } : p,
            ),
          )
        }}
      />

      <header className={`site-header container ${scrolled ? 'is-scrolled' : ''}`}>
        <a
          href="#top"
          className="brand-mark-link"
          onClick={(e) => {
            e.preventDefault()
            setView('home')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <BrandMark variant="nav" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
        >
          {t('navMenu')}
        </button>

        <nav className={`nav ${menuOpen ? 'is-open' : ''}`}>
          <button
            type="button"
            className={view === 'home' ? 'is-active' : ''}
            onClick={() => {
              setView('home')
              setMenuOpen(false)
            }}
          >
            {t('navHome')}
          </button>
          <button
            type="button"
            className={view === 'shop' ? 'is-active' : ''}
            onClick={() => openShopTab()}
          >
            {t('navShop')}
          </button>
          <button type="button" onClick={() => openShopTab('Lingerie')}>
            {t('navLingerie')}
          </button>
          <button type="button" onClick={() => openShopTab('For Her')}>
            {t('navForHer')}
          </button>
          <button type="button" onClick={() => openShopTab('For Him')}>
            {t('navForHim')}
          </button>
          <LanguageSwitcher />
          <button
            type="button"
            className="cart-pill prize-pill"
            onClick={openPrizes}
          >
            {t('navPrizes')} <em>{wonPrizes.filter((p) => !p.claimed).length}</em>
          </button>
          <span className="cart-pill" aria-live="polite">
            {t('navBag')} <em>{cartCount}</em>
          </span>
        </nav>
      </header>

      <main id="top">
        {view === 'home' && (
          <>
            <section className="hero">
              <div className="hero-veil" aria-hidden />
              <div className="container hero-split">
                <div className="hero-copy">
                  <p className="section-kicker rise">{t('ageKicker')}</p>
                  <BrandMark variant="hero" as="h1" className="rise" />
                  <p className="hero-line rise rise-delay-1">{t('heroLine')}</p>
                  <div className="hero-actions rise rise-delay-2">
                    <button className="btn btn-primary" type="button" onClick={() => goShop()}>
                      {t('shopTheEdit')}
                    </button>
                    <button className="btn btn-ghost" type="button" onClick={() => goShop('Lingerie')}>
                      {t('lingerie')}
                    </button>
                  </div>
                </div>
                <figure className="hero-frame rise rise-delay-1">
                  <img src={HERO_IMAGE} alt="" fetchPriority="high" />
                </figure>
              </div>
            </section>

            <section className="mood-section">
              <div className="container">
                <div className="section-head mood-head">
                  <div>
                    <p className="section-kicker">{t('moodKicker')}</p>
                    <h2 className="section-title">{t('moodTitle')}</h2>
                  </div>
                </div>
                <div className="cat-strip">
                  {MOOD_ROOMS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className="cat-item"
                      onClick={() => goShop(c.name)}
                    >
                      <img src={c.image} alt="" loading="lazy" />
                      <span className="cat-item-shade" />
                      <strong>{t(c.titleKey)}</strong>
                      <span>{t(c.hintKey)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="look-band" aria-label={`${BRAND.name} look`}>
              <div className="look-band-media" aria-hidden>
                <img src={LOOK_BAND} alt="" loading="lazy" />
              </div>
              <div className="look-band-veil" aria-hidden />
              <div className="look-band-copy">
                <BrandMark variant="banner" as="p" />
                <h2 className="look-band-title">{t('lookBandTitle')}</h2>
                <button className="btn btn-primary" type="button" onClick={() => goShop('Lingerie')}>
                  {t('shopLingerie')}
                </button>
              </div>
            </section>

            <section className="section featured-section container">
              <div className="section-head">
                <div>
                  <p className="section-kicker">{t('catNew')}</p>
                  <h2 className="section-title">{t('theEdit')}</h2>
                  <p className="section-sub">
                    {loading
                      ? t('loadingCollection')
                      : t('piecesTonight', { n: products.length })}
                  </p>
                </div>
                <button className="btn btn-ghost" type="button" onClick={() => goShop()}>
                  {t('viewAll')}
                </button>
              </div>
              <UpdateRemark />
              <ProductGrid products={featured} onOpen={openProduct} />
            </section>
          </>
        )}

        {view === 'shop' && (
          <section className="shop-page">
            <div className="shop-hero">
              <div className="shop-hero-media" aria-hidden>
                <img src={SHOP_BANNER} alt="" />
              </div>
              <div className="container shop-hero-copy">
                <p className="section-kicker">{t('shopKicker')}</p>
                <BrandMark variant="banner" as="h1" />
                <p className="shop-hero-line">
                  {loading
                    ? t('pullingProducts')
                    : t('piecesShown', {
                        n: products.length,
                        total: products.length,
                      })}
                </p>
                <UpdateRemark />
              </div>
            </div>

            <div className="section container">
              <div className="toolbar">
                <input
                  type="search"
                  placeholder={t('searchPleasure')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={t('searchPleasure')}
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label={t('moodTitle')}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t(categoryKey(c))}
                    </option>
                  ))}
                </select>
              </div>

              {loading ? (
                <div className="empty-state">{t('loadingCatalog')}</div>
              ) : (
                <ShopCatalog
                  products={products}
                  query={query}
                  category={category}
                  onOpen={openProduct}
                />
              )}
            </div>
          </section>
        )}

        {view === 'detail' && selected && (
          <ProductDetail
            product={selected}
            catalog={products}
            onBack={() => setView('shop')}
            onAdd={addToCart}
            onOpenRelated={(p) => {
              setSelected(p)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            onBrowseCategory={(category) => goShop(category)}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <BrandMark variant="footer" as="p" />
            <p className="footer-copy">{t('ageStory1')}</p>
          </div>
          <div className="footer-col">
            <h4>{t('navShop')}</h4>
            <button type="button" onClick={() => goShop('Lingerie')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'var(--mute)', display: 'block', marginBottom: '0.45rem' }}>
              {t('navLingerie')}
            </button>
            <button type="button" onClick={() => goShop('For Her')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'var(--mute)', display: 'block', marginBottom: '0.45rem' }}>
              {t('navForHer')}
            </button>
            <button type="button" onClick={() => goShop('For Him')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'var(--mute)', display: 'block', marginBottom: '0.45rem' }}>
              {t('navForHim')}
            </button>
          </div>
          <div className="footer-col">
            <h4>{t('privateBox')}</h4>
            <p>{t('discreetShip')}</p>
            <p>{t('adultOnly')}</p>
            <p>{t('privateBox')}</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 {BRAND.name}</span>
          <span>{t('footerTag')}</span>
        </div>
      </footer>
    </>
  )
}

function ProductGrid({
  products,
  onOpen,
}: {
  products: Product[]
  onOpen: (p: Product) => void
}) {
  const { t, formatPrice, productName } = useI18n()

  if (!products.length) {
    return <div className="empty-state">{t('emptyFilter')}</div>
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <button key={p.id} type="button" className="product" onClick={() => onOpen(p)}>
          <div className="product-media">
            <span className="product-badge">
              {p.newArrival ? t('catNew') : t(categoryKey(p.category))}
            </span>
            {westernCastImage(p) ? (
              <img src={westernCastImage(p)!} alt="" loading="lazy" />
            ) : (
              <div style={{ height: '100%', background: 'var(--ink-3)' }} />
            )}
          </div>
          <div className="product-body">
            <span className="product-cat">{t(categoryKey(p.category))}</span>
            <h3 className="product-name">{productName(p.name)}</h3>
            <div className="product-price">
              {p.oldPrice != null && <span className="old">{formatPrice(p.oldPrice)}</span>}
              <span className="now">{formatPrice(p.price)}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
