import { useI18n } from '../i18n/I18nContext'

export function UpdateRemark() {
  const { t } = useI18n()
  return (
    <aside className="update-remark" aria-label={t('updateMarkKicker')}>
      <strong>{t('updateMarkKicker')}</strong>
      <p>{t('updateMarkBody')}</p>
    </aside>
  )
}
