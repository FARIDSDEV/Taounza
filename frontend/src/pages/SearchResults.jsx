import { useSearchParams, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { SearchService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './SearchResults.css'

const TYPE_LABEL = {
  news: ['خبر', 'Actualité'], project: ['مشروع', 'Projet'], document: ['وثيقة', 'Document'],
  contract: ['صفقة', 'Marché public'], deliberation: ['مقرر', 'Délibération'],
}
const hrefFor = (r) => ({
  news: `/actualites/${r.slug}`, project: '/projets', document: '/documents', contract: '/marches-publics', deliberation: '/conseil',
}[r.type] || '/')

export default function SearchResults() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.pages.searchTitle, noindex: true })
  const p = t.pages
  const [params] = useSearchParams()
  const q = (params.get('q') || '').trim()
  const { data, loading, error, reload } = useApi(() => SearchService.query(q), [q])

  return (
    <div>
      <PageHeader title={p.searchTitle} subtitle={q ? `${p.searchResultsFor} "${q}"` : undefined} />
      <section className="section">
        <div className="container">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="search-empty">{p.noResults}</p>}
                <ul className="search-results">
                  {data.data.map((r) => (
                    <li key={`${r.type}-${r.id}`}>
                      <span className="search-results__type">{TYPE_LABEL[r.type]?.[lang === 'ar' ? 0 : 1]}</span>
                      {r.type === 'document'
                        ? <a href={r.file_url} target="_blank" rel="noreferrer">{r[`title_${lang}`]}</a>
                        : <Link to={hrefFor(r)}>{r[`title_${lang}`]}</Link>}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
