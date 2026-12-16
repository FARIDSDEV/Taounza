import { useParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { PagesService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import { useSeo } from '../hooks/useSeo.js'
import { isNotFound } from '../utils/format.js'
import Async from '../components/ui/Async.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

// Renders any "Pages" entry from the dashboard, either by a fixed slug
// (<DynamicPage slug="gouvernance" />) or from the URL (/p/:slug).
export default function DynamicPage({ slug: fixedSlug }) {
  const params = useParams()
  const slug = fixedSlug || params.slug
  const { t, lang } = useLanguage()
  const { data, loading, error, reload } = useApi(() => PagesService.bySlug(slug), [slug])
  const page = data?.data

  const plain = page ? (page[`content_${lang}`] || '').replace(/\s+/g, ' ').trim() : ''
  const notFound = !!error && isNotFound(error)
  useSeo({
    enabled: !!page || notFound,
    noindex: notFound,
    title: notFound ? (lang === 'ar' ? 'الصفحة غير موجودة' : 'Page introuvable') : page?.[`title_${lang}`],
    description: page?.[`meta_description_${lang}`] || (plain.length > 160 ? `${plain.slice(0, 157)}...` : plain),
  })

  if (error && isNotFound(error)) {
    return <div className="container container--pad"><p>{t.pages.noResults}</p></div>
  }

  return (
    <div>
      <PageHeader title={page ? page[`title_${lang}`] : ''} />
      <section className="section">
        <div className="container container--narrow">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              // Plain text, never injected as HTML.
              <div className="page-text">
                {page[`content_${lang}`]}
              </div>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
