import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { ProjectsService } from '../../services/api.js'
import { useApi } from '../../hooks/useApi.js'
import { formatMoney, projectStatusLabel } from '../../utils/format.js'
import Async from '../ui/Async.jsx'
import Cover from '../ui/Cover.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './ProjectsPreview.css'

export default function ProjectsPreview() {
  const { t, lang } = useLanguage()
  const { data, loading, error, reload } = useApi(() => ProjectsService.list({ per_page: 3 }), [])
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.projectsTitle}</h2>
          <Link className="btn btn--ghost" to="/projets">{t.readMore}</Link>
        </div>
        <Async loading={loading} error={error} onRetry={reload}>
          {() => (
            <div className="grid grid--3">
              {data.data.map((p) => (
                <div key={p.id} className="card project-card">
                  <Cover src={p.image} className="project-card__image" />
                  <div className="project-card__body">
                    <h3>{p[`name_${lang}`]}</h3>
                    <div className="project-card__meta">
                      <span className={`status status--${p.status}`}>{projectStatusLabel(t, p.status)}</span>
                      <span>{formatMoney(p.budget)}</span>
                    </div>
                    <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${p.progress}%` }} /></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Async>
      </div>
    </section>
  )
}
