import { useParams, Link } from 'react-router-dom'
import { FaRegCalendarAlt, FaArrowRight, FaArrowLeft } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { NewsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import { useSeo } from '../hooks/useSeo.js'
import { isNotFound } from '../utils/format.js'
import Async from '../components/ui/Async.jsx'
import Cover from '../components/ui/Cover.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import '../components/ui/NewsCard.css'
import './NewsDetail.css'

export default function NewsDetail() {
  const { slug } = useParams()
  const { t, lang, dir } = useLanguage()
  const { data, loading, error, reload } = useApi(() => NewsService.bySlug(slug), [slug])
  const item = data?.data

  const plain = item ? (item[`content_${lang}`] || '').replace(/\s+/g, ' ').trim() : ''
  const notFound = !!error && isNotFound(error)
  useSeo({
    enabled: !!item || notFound,
    // A missing article must not look like a real page to search engines.
    noindex: notFound,
    title: notFound ? (lang === 'ar' ? 'الصفحة غير موجودة' : 'Page introuvable') : item?.[`title_${lang}`],
    description: plain.length > 160 ? `${plain.slice(0, 157)}...` : plain,
    image: item?.image,
    type: 'article',
    jsonLd: item && {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: item[`title_${lang}`],
      inLanguage: lang,
      image: [new URL(item.image || '/og-default.png', window.location.origin).href],
      datePublished: item.published_at,
      mainEntityOfPage: window.location.href,
      publisher: { '@type': 'Organization', name: 'الجماعة الترابية تاونزة', logo: { '@type': 'ImageObject', url: `${window.location.origin}/og-default.png` } },
    },
  })

  const back = (
    <Link to="/actualites" className="btn btn--ghost">
      {dir === 'rtl' ? <FaArrowRight /> : <FaArrowLeft />} {t.newsTitle}
    </Link>
  )

  if (error && isNotFound(error)) {
    return <div className="container container--pad"><p>{t.pages.noResults}</p>{back}</div>
  }

  return (
    <div>
      {item && <PageHeader title={item[`title_${lang}`]} />}
      <section className="section">
        <div className="container news-detail">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                <div className="news-detail__meta">
                  {item.category && <span className="news-pill">{item.category[`name_${lang}`]}</span>}
                  <span><FaRegCalendarAlt /> {item.published_at}</span>
                </div>
                <Cover src={item.image} className="news-detail__image" />
                {/* Plain text only (never injected as HTML) -> no XSS from dashboard content. */}
                <p className="news-detail__body pre-wrap">{item[`content_${lang}`]}</p>
                {back}
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
