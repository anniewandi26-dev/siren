import { BRAND } from '../brand'

type Variant = 'nav' | 'hero' | 'banner' | 'panel' | 'footer' | 'intro' | 'inline'

type Props = {
  variant?: Variant
  className?: string
  as?: 'span' | 'p' | 'h1' | 'div'
}

export function BrandMark({ variant = 'nav', className = '', as: Tag = 'span' }: Props) {
  return (
    <Tag className={`brand-mark brand-mark--${variant} ${className}`.trim()} aria-label={BRAND.name}>
      <span className="brand-mark-word" aria-hidden>
        <em className="brand-mark-lead">{BRAND.mark.lead}</em>
        <i className="brand-mark-accent">{BRAND.mark.accent}</i>
      </span>
      {variant === 'hero' || variant === 'banner' ? (
        <span className="brand-mark-rule" aria-hidden />
      ) : null}
    </Tag>
  )
}
