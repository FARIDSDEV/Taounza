import { useLanguage } from '../../context/LanguageContext.jsx'
import { GalleryService } from '../../services/api.js'
import { useApi } from '../../hooks/useApi.js'
import Async from '../ui/Async.jsx'
import Cover from '../ui/Cover.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './Gallery.css'

export default function Gallery() {
  const { t, lang } = useLanguage()
  const { data, loading, error, reload } = useApi(() => GalleryService.list({ limit: 8 }), [])
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.galleryTitle}</h2>
        </div>
        <Async loading={loading} error={error} onRetry={reload}>
          {() => (
            <div className="gallery-grid">
              {data.data.map((g, i) => (
                <Cover key={g.id} src={g.image} alt={g[`caption_${lang}`] || ''} className={`gallery-grid__item ${i % 5 === 0 ? 'is-wide' : ''}`} />
              ))}
            </div>
          )}
        </Async>
      </div>
    </section>
  )
}
