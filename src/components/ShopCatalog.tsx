import { useEffect, useMemo, useRef, useState } from 'react'
import { SHOP_SECTIONS, type Product } from '../data/seedProducts'
import { categoryKey } from '../i18n/categories'
import { useI18n } from '../i18n/I18nContext'
import { westernCastImage } from '../data/ageGateLooks'

const CHUNK = 24

type Props = {
  products: Product[]
  query: string
  category: string
  onOpen: (p: Product) => void
}

export function ShopCatalog({ products, query, category, onOpen }: Props) {
  const { t } = useI18n()

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase()
    const match = (p: Product) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)

    const cats =
      category === 'All'
        ? [...SHOP_SECTIONS]
        : SHOP_SECTIONS.filter((c) => c === category)

    const arrivals =
      category === 'All' ? products.filter((p) => p.newArrival && match(p)) : []

    const rest = cats
      .map((cat) => ({
        cat,
        items: products.filter((p) => p.category === cat && match(p)),
      }))
      .filter((s) => s.items.length > 0)

    return arrivals.length ? [{ cat: 'New', items: arrivals }, ...rest] : rest
  }, [products, query, category])

  if (!sections.length) {
    return <div className="empty-state">{t('emptyFilter')}</div>
  }

  return (
    <div className="shop-catalog">
      <div className="shop-jump" role="navigation" aria-label={t('moodTitle')}>
        {sections.map(({ cat, items }) => (
          <button
            key={cat}
            type="button"
            className={category === cat || (category === 'All' && cat === sections[0]?.cat) ? 'is-active' : ''}
            onClick={() => {
              document.getElementById(`shop-sec-${cat}`)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }}
          >
            {t(categoryKey(cat))}
            <em>{items.length}</em>
          </button>
        ))}
      </div>

      <div className="shop-sections">
        {sections.map(({ cat, items }, index) => (
          <CategorySection
            key={cat}
            cat={cat}
            items={items}
            priority={index < 2}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  )
}

function CategorySection({
  cat,
  items,
  priority,
  onOpen,
}: {
  cat: string
  items: Product[]
  priority: boolean
  onOpen: (p: Product) => void
}) {
  const { t } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const moreRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(priority)
  const [shown, setShown] = useState(CHUNK)

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '280px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [visible])

  useEffect(() => {
    setShown(CHUNK)
  }, [items])

  useEffect(() => {
    if (!visible || shown >= items.length) return
    const el = moreRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown((n) => Math.min(items.length, n + CHUNK))
        }
      },
      { rootMargin: '480px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [visible, shown, items.length])

  const slice = visible ? items.slice(0, shown) : []
  const more = items.length - shown

  return (
    <section
      ref={ref}
      id={`shop-sec-${cat}`}
      className="shop-section"
      aria-labelledby={`shop-sec-title-${cat}`}
    >
      <header className="shop-section-head">
        <div>
          <p className="section-kicker">{t('collection')}</p>
          <h2 id={`shop-sec-title-${cat}`} className="section-title">
            {t(categoryKey(cat))}
          </h2>
          <p className="section-sub">{t('piecesTonight', { n: items.length })}</p>
        </div>
      </header>

      {visible ? (
        <>
          <ProductGrid products={slice} onOpen={onOpen} />
          {more > 0 && (
            <div className="shop-section-more" ref={moreRef}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setShown(items.length)}
              >
                {t('viewAll')} · +{more}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="shop-section-skeleton" aria-hidden />
      )}
    </section>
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
