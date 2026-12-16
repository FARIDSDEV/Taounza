import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { AlbumsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import Cover from '../components/ui/Cover.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import ZelligeMark from '../components/ui/ZelligeMark.jsx'
import '../components/home/Gallery.css'

export default function GalleryPage() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.galleryTitle, description: SEO.gallery })
  const { data, loading, error, reload } = useApi(() => AlbumsService.list(), [])
  return (
    <div>
      <PageHeader title={t.galleryTitle} />
      <section className="section">
        <div className="container">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="async-state">{t.pages.noResults}</p>}
                {data.data.map((album) => (
                  <div key={album.id} className="gallery-album">
                    <div className="section-head"><h2><ZelligeMark />{album[`title_${lang}`]}</h2></div>
                    <div className="gallery-grid">
                      {album.images.map((img) => (
                        <a key={img.id} href={img.image} target="_blank" rel="noreferrer">
                          <Cover src={img.image} alt={img[`caption_${lang}`] || ''} className="gallery-grid__item" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
                <Link className="btn btn--ghost" to="/videos">{t.videosTitle}</Link>
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
