import { useParams } from 'react-router-dom'
import { useAdminT } from '../i18n.js'

export default function ComingSoon() {
  const { key } = useParams()
  const { t } = useAdminT()
  return (
    <div className="adm-card adm-empty">
      <h2>{t(key)}</h2>
      <p>{t('comingSoonText')}</p>
    </div>
  )
}
