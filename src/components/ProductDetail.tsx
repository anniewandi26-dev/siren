import { useMemo, useState } from 'react'
import { westernCastImage } from '../data/ageGateLooks'
import { featuredCopy, findFeaturedDetail } from '../data/featuredDetails'
import { productDedupeKey, type Product } from '../data/seedProducts'
import { categoryKey } from '../i18n/categories'
import { useI18n } from '../i18n/I18nContext'

type Tab = 'story' | 'care' | 'specs'

type Props = {
  product: Product
  catalog: Product[]
  onBack: () => void
  onAdd: () => void
  onOpenRelated: (p: Product) => void
  onBrowseCategory: (category: string) => void
}

export function ProductDetail({
  product,
  catalog,
  onBack,
  onAdd,
  onOpenRelated,
  onBrowseCategory,
}: Props) {
  const { t, formatPrice, productName, productDesc, locale } = useI18n()
  const featured = findFeaturedDetail(product)
  const copy = featured ? featuredCopy(featured, locale) : null
  const [tab, setTab] = useState<Tab>('story')

  const related = useMemo(() => {
    const selfKey = productDedupeKey(product.name, product.url || '', product.id)
    return catalog
      .filter((p) => p.category === product.category)
      .filter((p) => productDedupeKey(p.name, p.url || '', p.id) !== selfKey)
      .filter((p) => p.image)
      .slice(0, 4)
  }, [catalog, product])

  const image = westernCastImage(product)
  const storyText = copy?.story || productDesc()

  return (
    <section className="container detail">
      <div>
        <button className="back-link" type="button" onClick={onBack}>
          {t('backToShop')}
        </button>
        <div className="detail-media">
          {image ? (
            <img src={image} alt={productName(product.name)} />
          ) : (
            <div style={{ height: '100%', background: 'var(--ink-3)' }} />
          )}
        </div>
      </div>

      <div className="detail-info">
        <p className="detail-kicker">{t(categoryKey(product.category))}</p>
        <h1 className="detail-title">{productName(product.name)}</h1>
        <div className="detail-price-row">
          <p className="detail-price">{formatPrice(product.price)}</p>
          {product.oldPrice != null &&
            product.price != null &&
            product.oldPrice > product.price && (
              <span className="detail-old-price">{formatPrice(product.oldPrice)}</span>
            )}
        </div>
        {featured && <p className="detail-stock">{t('detailInStock')}</p>}

        {copy && copy.features.length > 0 && (
          <div className="detail-highlights">
            <p className="detail-section-label">{t('detailHighlights')}</p>
            <ul>
              {copy.features.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}

        {featured ? (
          <div className="detail-tabs">
            <div className="detail-tablist" role="tablist">
              {(
                [
                  ['story', 'detailTabStory'],
                  ['care', 'detailTabCare'],
                  ['specs', 'detailTabSpecs'],
                ] as const
              ).map(([id, labelKey]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={tab === id ? 'is-active' : ''}
                  onClick={() => setTab(id)}
                >
                  {t(labelKey)}
                </button>
              ))}
            </div>
            <div className="detail-tabpanel" role="tabpanel">
              {tab === 'story' && <p className="detail-desc">{storyText}</p>}
              {tab === 'care' && <p className="detail-desc">{copy!.care}</p>}
              {tab === 'specs' && (
                <ul className="detail-specs">
                  {copy!.specs.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : (
          <p className="detail-desc">{storyText}</p>
        )}

        <div className="detail-trust">
          <span>{t('discreetShip')}</span>
          <span>{t('privateBox')}</span>
          <span>{t('adultOnly')}</span>
        </div>

        <div className="detail-actions">
          <button className="btn btn-primary" type="button" onClick={onAdd}>
            {t('addToBag')}
          </button>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => onBrowseCategory(product.category)}
          >
            {t(categoryKey(product.category))}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="detail-related">
          <p className="detail-section-label">{t('detailRelated')}</p>
          <div className="detail-related-grid">
            {related.map((p) => (
              <button
                key={p.id}
                type="button"
                className="detail-related-card"
                onClick={() => onOpenRelated(p)}
              >
                <span className="detail-related-media">
                  {westernCastImage(p) ? (
                    <img src={westernCastImage(p)!} alt="" />
                  ) : null}
                </span>
                <span className="detail-related-name">{productName(p.name)}</span>
                <span className="detail-related-price">{formatPrice(p.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
