import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { NewsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import NewsCard from '../components/ui/NewsCard.jsx'
import PublicPagination from '../components/ui/PublicPagination.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './News.css'

export default function News() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.newsTitle, description: SEO.news })
  const [page, setPage] = useState(1)
  const { data, loading, error, reload } = useApi(() => NewsService.list({ page, per_page: 9 }), [page])

  return (
    <div>
      <PageHeader title={t.newsTitle} />
      <section className="section">
        <div className="container">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="async-state">{t.pages.noResults}</p>}
                <div className="grid grid--3">
                  {data.data.map((n) => <NewsCard key={n.id} item={n} />)}
                </div>
                <PublicPagination meta={data.meta} onPage={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
