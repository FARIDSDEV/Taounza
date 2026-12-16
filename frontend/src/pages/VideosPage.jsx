import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { VideosService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

// watch?v=ID, youtu.be/ID, /embed/ID, /shorts/ID  ->  ID
export function youtubeId(url) {
  try {
    const u = new URL(url)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1)
    if (u.searchParams.get('v')) return u.searchParams.get('v')
    const m = u.pathname.match(/\/(embed|shorts)\/([\w-]+)/)
    return m ? m[2] : null
  } catch (e) { return null }
}

export default function VideosPage() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.videosTitle, description: SEO.videos })
  const { data, loading, error, reload } = useApi(() => VideosService.list(), [])
  return (
    <div>
      <PageHeader title={t.videosTitle} />
      <section className="section">
        <div className="container">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="async-state">{t.pages.noResults}</p>}
                <div className="grid grid--3">
                  {data.data.map((v) => {
                    const id = youtubeId(v.youtube_url)
                    return (
                      <div key={v.id} className="card">
                        {id ? (
                          <iframe
                            className="video-frame"
                            title={v[`title_${lang}`]}
                            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`}
                            loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
                          />
                        ) : (
                          <a href={v.youtube_url} target="_blank" rel="noreferrer" className="video-fallback">YouTube ↗</a>
                        )}
                        <h3 className="video-title">{v[`title_${lang}`]}</h3>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
