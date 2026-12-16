import { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { NewsService } from '../../services/api.js'
import { useApi } from '../../hooks/useApi.js'
import Async from '../ui/Async.jsx'
import NewsCard from '../ui/NewsCard.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './NewsSlider.css'

const PAGE_SIZE = 3

export default function NewsSlider() {
  const { t, lang, dir } = useLanguage()
  const [page, setPage] = useState(0)
  const { data, loading, error, reload } = useApi(() => NewsService.list({ per_page: 9 }), [])

  return (
    <section className="section news">
      <div className="container">
        <Async loading={loading} error={error} onRetry={reload}>
          {() => {
            const news = data.data
            const maxPage = Math.max(0, Math.ceil(news.length / PAGE_SIZE) - 1)
            const next = () => setPage((p) => (p >= maxPage ? 0 : p + 1))
            const prev = () => setPage((p) => (p <= 0 ? maxPage : p - 1))
            const visible = news.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)
            return (
              <>
                <div className="section-head">
                  <h2><ZelligeMark />{t.newsTitle}</h2>
                  {maxPage > 0 && (
                    <div className="news__nav">
                      <button onClick={dir === 'rtl' ? next : prev} aria-label="prev"><FaChevronRight /></button>
                      <button onClick={dir === 'rtl' ? prev : next} aria-label="next"><FaChevronLeft /></button>
                    </div>
                  )}
                </div>
                {news.length === 0 && <p className="async-state">{t.pages.noResults}</p>}
                <div className="grid grid--3">
                  {visible.map((n) => <NewsCard key={n.id} item={n} />)}
                </div>
              </>
            )
          }}
        </Async>
      </div>
    </section>
  )
}
