import { useAuth } from '../AuthContext.jsx'
import { useAdminT } from '../i18n.js'

// Hides a page from users whose role lacks the section (the API enforces it as well).
export default function SectionGuard({ section, children }) {
  const { can } = useAuth()
  const { t } = useAdminT()
  if (!can(section)) return <div className="adm-card adm-empty">{t('forbidden')}</div>
  return children
}
