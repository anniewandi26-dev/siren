import { useEffect, useState } from 'react'
import type { Product } from '../data/seedProducts'
import { westernCastImage } from '../data/ageGateLooks'
import { categoryKey } from '../i18n/categories'
import { useI18n } from '../i18n/I18nContext'

export type WonPrize = {
  key: string
  product: Product
  image: string | null
  claimed: boolean
  claimedAt?: string
}

type Props = {
  open: boolean
  prizes: WonPrize[]
  onClose: () => void
  onClaim: (key: string, form: { name: string; phone: string; note: string }) => void
}

export function PrizeClaim({ open, prizes, onClose, onClaim }: Props) {
  const { t, productName } = useI18n()
  const pending = prizes.filter((p) => !p.claimed)
  const claimed = prizes.filter((p) => p.claimed)
  const [activeKey, setActiveKey] = useState('')
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!open) return
    const first = prizes.find((p) => !p.claimed) ?? prizes[0]
    if (first) {
      setActiveKey(first.key)
      setStep(first.claimed ? 2 : 0)
    }
    setName('')
    setPhone('')
    setNote('')
  }, [open])

  if (!open) return null

  const active = prizes.find((p) => p.key === activeKey) ?? prizes[0] ?? null
  const steps = [t('prizeStep1'), t('prizeStep2'), t('prizeStep3')]

  const startClaim = (key: string) => {
    const item = prizes.find((p) => p.key === key)
    setActiveKey(key)
    setStep(item?.claimed ? 2 : 0)
    setName('')
    setPhone('')
    setNote('')
  }

  const submit = () => {
    if (!active || active.claimed) return
    if (!name.trim() || !phone.trim()) return
    onClaim(active.key, { name: name.trim(), phone: phone.trim(), note: note.trim() })
    setStep(2)
  }

  return (
    <div className="prize-overlay" role="dialog" aria-modal="true" aria-label={t('prizeTitle')}>
      <div className="prize-panel rise">
        <button type="button" className="lottery-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <p className="lottery-kicker">{t('prizeKicker')}</p>
        <h2>{t('prizeTitle')}</h2>
        <p className="prize-sub">{t('prizeSub')}</p>

        <ol className="prize-steps">
          {steps.map((label, i) => (
            <li key={label} className={step === i ? 'is-active' : step > i ? 'is-done' : ''}>
              <span>{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>

        {prizes.length === 0 ? (
          <div className="prize-empty">{t('prizeEmpty')}</div>
        ) : (
          <>
            <div className="prize-list">
              {prizes.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`prize-item ${active?.key === p.key ? 'is-active' : ''} ${p.claimed ? 'is-claimed' : ''}`}
                  onClick={() => startClaim(p.key)}
                >
                  <img src={p.image || westernCastImage(p.product) || ''} alt="" />
                  <div>
                    <strong>{productName(p.product.name)}</strong>
                    <em>{p.claimed ? t('prizeClaimed') : t('prizePending')}</em>
                  </div>
                </button>
              ))}
            </div>

            {active && (
              <div className="prize-claim-box">
                {step === 0 && (
                  <>
                    <p className="prize-box-title">{t('prizeConfirm')}</p>
                    <div className="prize-preview">
                      {(active.image || westernCastImage(active.product)) && (
                        <img
                          src={active.image || westernCastImage(active.product)!}
                          alt={active.product.name}
                        />
                      )}
                      <div>
                        <strong>{productName(active.product.name)}</strong>
                        <span>{t(categoryKey(active.product.category))}</span>
                      </div>
                    </div>
                    {!active.claimed ? (
                      <button type="button" className="btn btn-primary" onClick={() => setStep(1)}>
                        {t('prizeNext')}
                      </button>
                    ) : (
                      <p className="prize-done">{t('prizeDoneItem')}</p>
                    )}
                  </>
                )}

                {step === 1 && !active.claimed && (
                  <>
                    <p className="prize-box-title">{t('prizeForm')}</p>
                    <label className="prize-field">
                      {t('prizeName')}
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('prizeNamePh')}
                      />
                    </label>
                    <label className="prize-field">
                      {t('prizePhone')}
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('prizePhonePh')}
                      />
                    </label>
                    <label className="prize-field">
                      {t('prizeNote')}
                      <input
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={t('prizeNotePh')}
                      />
                    </label>
                    <div className="prize-actions">
                      <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>
                        {t('prizeBack')}
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={submit}
                        disabled={!name.trim() || !phone.trim()}
                      >
                        {t('prizeSubmit')}
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <p className="prize-box-title">{t('prizeSuccessTitle')}</p>
                    <p className="prize-done">{t('prizeSuccessBody')}</p>
                    <button type="button" className="btn btn-primary" onClick={onClose}>
                      {t('prizeFinish')}
                    </button>
                  </>
                )}
              </div>
            )}

            <p className="prize-foot">{t('prizeFoot', { p: pending.length, c: claimed.length })}</p>
          </>
        )}
      </div>
    </div>
  )
}
