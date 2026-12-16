import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaCheckCircle, FaRegCalendarAlt, FaGavel } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { CouncilService, SessionsService, DeliberationsService, CommitteesService, PagesService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import Cover from '../components/ui/Cover.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './Council.css'

const TABS = ['president', 'members', 'committees', 'competences', 'sessions', 'deliberations']

function SessionsTab({ lang }) {
  const { data, loading, error, reload } = useApi(() => SessionsService.list(), [])
  return (
    <Async loading={loading} error={error} onRetry={reload}>
      {() => (
        <div className="grid grid--3">
          {data.data.map((s) => (
            <div key={s.id} className="card session-card">
              <span className="session-card__type">{s[`type_${lang}`]}</span>
              <h3>{new Date(s.session_date).toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'fr-FR', { month: 'long', year: 'numeric' })}</h3>
              <span className="session-card__date"><FaRegCalendarAlt /> {s.session_date}</span>
              <span className="session-card__topics">{s.agenda_items_count} {lang === 'ar' ? 'نقط بجدول الأعمال' : "points à l'ordre du jour"}</span>
            </div>
          ))}
        </div>
      )}
    </Async>
  )
}

function CommitteesTab({ lang }) {
  const { data, loading, error, reload } = useApi(() => CommitteesService.list(), [])
  return (
    <Async loading={loading} error={error} onRetry={reload}>
      {() => (
        <ul className="simple-list">
          {data.data.map((c) => (
            <li key={c.id}><FaCheckCircle className="simple-list__icon" />{c[`name_${lang}`]}</li>
          ))}
        </ul>
      )}
    </Async>
  )
}

// One competence per line in the dashboard page "conseil-competences".
function CompetencesTab({ lang }) {
  const { data, loading, error, reload } = useApi(() => PagesService.bySlug('conseil-competences'), [])
  return (
    <Async loading={loading} error={error} onRetry={reload}>
      {() => (
        <ul className="simple-list">
          {(data.data[`content_${lang}`] || '').split('\n').map((l) => l.trim()).filter(Boolean).map((c, i) => (
            <li key={i}><FaGavel className="simple-list__icon" />{c}</li>
          ))}
        </ul>
      )}
    </Async>
  )
}

function DeliberationsTab({ lang }) {
  const { data, loading, error, reload } = useApi(() => DeliberationsService.list({ per_page: 30 }), [])
  return (
    <Async loading={loading} error={error} onRetry={reload}>
      {() => (
        <ul className="deliberations-list">
          {data.data.map((d) => (
            <li key={d.id}>
              <span className="deliberations-list__ref">{d.reference}</span>
              <span className="deliberations-list__title">{d[`title_${lang}`]}</span>
              <span className="deliberations-list__date">{d.deliberation_date}</span>
              {d.file && <a href={d.file} target="_blank" rel="noreferrer">PDF</a>}
            </li>
          ))}
        </ul>
      )}
    </Async>
  )
}

export default function Council() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.pages.councilTitle, description: SEO.council })
  const p = t.pages
  const [params] = useSearchParams()
  const initialTab = TABS.includes(params.get('tab')) ? params.get('tab') : 'president'
  const [tab, setTab] = useState(initialTab)
  const members = useApi(() => CouncilService.list(), [])

  const tabLabel = {
    president: p.presidentTab, members: p.membersTab, committees: p.committeesTab,
    competences: p.competencesTab, sessions: p.sessionsTab, deliberations: p.deliberationsTab,
  }
  const needsMembers = ['president', 'members'].includes(tab)

  return (
    <div className="council-page">
      <PageHeader title={p.councilTitle} />

      <div className="container">
        <div className="council-tabs" role="tablist">
          {TABS.map((key) => (
            <button key={key} role="tab" className={`council-tabs__btn ${tab === key ? 'is-active' : ''}`} onClick={() => setTab(key)}>
              {tabLabel[key]}
            </button>
          ))}
        </div>

        <div className="council-panel">
          {needsMembers && (
            <Async loading={members.loading} error={members.error} onRetry={members.reload}>
              {() => {
                const all = members.data.data
                const president = all.find((m) => m.is_president) || all[0]
                const others = all.filter((m) => m.id !== president?.id)

                if (tab === 'president') {
                  return president ? (
                    <div className="council-president">
                      <Cover src={president.photo} className="council-president__avatar" />
                      <div>
                        <h2>{president[`name_${lang}`]}</h2>
                        <span className="council-president__role">{president[`position_${lang}`]}</span>
                        <p>{president[`bio_${lang}`]}</p>
                      </div>
                    </div>
                  ) : <p className="async-state">{p.noResults}</p>
                }
                if (tab === 'members') {
                  return (
                    <div className="grid grid--3">
                      {others.map((m) => (
                        <div key={m.id} className="card member-card">
                          <Cover src={m.photo} className="member-card__avatar" />
                          <h3>{m[`name_${lang}`]}</h3>
                          <span>{m[`position_${lang}`]}</span>
                          <p>{m[`bio_${lang}`]}</p>
                        </div>
                      ))}
                    </div>
                  )
                }
                return null
              }}
            </Async>
          )}

          {tab === 'committees' && <CommitteesTab lang={lang} />}
          {tab === 'competences' && <CompetencesTab lang={lang} />}
          {tab === 'sessions' && <SessionsTab lang={lang} />}
          {tab === 'deliberations' && <DeliberationsTab lang={lang} />}
        </div>
      </div>
    </div>
  )
}
