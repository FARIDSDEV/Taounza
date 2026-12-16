import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { ProjectsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import { formatMoney, projectStatusLabel } from '../utils/format.js'
import Async from '../components/ui/Async.jsx'
import Cover from '../components/ui/Cover.jsx'
import PublicPagination from '../components/ui/PublicPagination.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './Projects.css'

export default function Projects() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.pages.projectsTitle, description: SEO.projects })
  const p = t.pages
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const { data, loading, error, reload } = useApi(
    () => ProjectsService.list({ page, per_page: 9, status: filter === 'all' ? undefined : filter }),
    [page, filter]
  )

  const filters = [
    { id: 'all', label: p.allStatuses },
    { id: 'planned', label: p.statusPlanned },
    { id: 'ongoing', label: p.statusOngoing },
    { id: 'done', label: p.statusDone },
    { id: 'stopped', label: p.statusStopped },
  ]

  return (
    <div>
      <PageHeader title={p.projectsTitle} />
      <section className="section">
        <div className="container">
          <div className="projects-filters">
            {filters.map((f) => (
              <button key={f.id} className={`projects-filters__btn ${filter === f.id ? 'is-active' : ''}`} onClick={() => { setFilter(f.id); setPage(1) }}>
                {f.label}
              </button>
            ))}
          </div>

          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="async-state">{p.noResults}</p>}
                <div className="grid grid--3">
                  {data.data.map((pr) => (
                    <div key={pr.id} className="card project-card">
                      <Cover src={pr.image} className="project-card__image" />
                      <div className="project-card__body">
                        <h3>{pr[`name_${lang}`]}</h3>
                        <div className="project-card__meta">
                          <span className={`status status--${pr.status}`}>{projectStatusLabel(t, pr.status)}</span>
                          <span>{formatMoney(pr.budget)}</span>
                        </div>
                        <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${pr.progress}%` }} /></div>
                      </div>
                    </div>
                  ))}
                </div>
                <PublicPagination meta={data.meta} onPage={setPage} />
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
