import { useEffect, useState } from 'react'
import { FaNewspaper, FaProjectDiagram, FaFolderOpen, FaFileContract, FaInbox, FaUserTie } from 'react-icons/fa'
import { adminApi, errorMessage } from '../adminApi.js'
import { useAuth } from '../AuthContext.jsx'
import { useAdminT } from '../i18n.js'

const CARDS = [
  ['news', 'cNews', FaNewspaper], ['projects', 'cProjects', FaProjectDiagram], ['documents', 'cDocuments', FaFolderOpen],
  ['contracts', 'cContracts', FaFileContract], ['complaints', 'cComplaints', FaInbox], ['council_members', 'cCouncil', FaUserTie],
]
const COLORS = { planned: '#64748b', ongoing: '#c1652f', done: '#1e6b45', stopped: '#a83232', new: '#64748b', processing: '#c1652f', processed: '#1e6b45', rejected: '#a83232' }

// Plain CSS bars: no chart library needed for 3 simple charts.
function Bars({ items, vertical }) {
  const max = Math.max(1, ...items.map((i) => i.value))
  return (
    <div className={`adm-bars ${vertical ? 'adm-bars--v' : ''}`}>
      {items.map((i) => (
        <div key={i.key} className="adm-bar">
          <span className="adm-bar__value">{i.value}</span>
          <div className="adm-bar__track">
            <div className="adm-bar__fill" style={{ [vertical ? 'height' : 'width']: `${(i.value / max) * 100}%`, background: i.color || 'var(--tz-navy)' }} />
          </div>
          <span className="adm-bar__label">{i.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const { t, lang } = useAdminT()
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminApi.get('/admin/stats').then((r) => setStats(r.data)).catch((e) => setError(errorMessage(e)))
  }, [])

  if (error) return <div className="adm-alert">{error}</div>
  if (!stats) return <div className="adm-center">{t('loading')}</div>

  const locale = lang === 'ar' ? 'ar-MA' : 'fr-FR'
  const monthLabel = (ym) => new Date(+ym.slice(0, 4), +ym.slice(5) - 1, 1).toLocaleDateString(locale, { month: 'short' })
  const statusItems = (obj) => Object.entries(obj).map(([k, v]) => ({ key: k, value: v, label: t(`st_${k}`), color: COLORS[k] }))
  const { charts } = stats

  return (
    <div>
      <h1 className="adm-h1">{t('welcome')}, {user.name}</h1>

      <div className="adm-cards">
        {CARDS.filter(([k]) => stats.counts[k] !== null).map(([k, label, Icon]) => (
          <div key={k} className="adm-stat">
            <Icon />
            <strong>{stats.counts[k]}</strong>
            <span>{t(label)}</span>
          </div>
        ))}
      </div>

      <div className="adm-charts">
        {charts.news_by_month && (
          <section className="adm-card adm-card--wide">
            <h3>{t('chNews')}</h3>
            <Bars vertical items={charts.news_by_month.map((m) => ({ key: m.month, value: m.count, label: monthLabel(m.month) }))} />
          </section>
        )}
        {charts.projects_by_status && (
          <section className="adm-card">
            <h3>{t('chProjects')}</h3>
            <Bars items={statusItems(charts.projects_by_status)} />
          </section>
        )}
        {charts.complaints_by_status && (
          <section className="adm-card">
            <h3>{t('chComplaints')}</h3>
            <Bars items={statusItems(charts.complaints_by_status)} />
          </section>
        )}
      </div>
    </div>
  )
}
