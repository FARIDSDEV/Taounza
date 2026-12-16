import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { CouncilService } from '../../services/api.js'
import { useApi } from '../../hooks/useApi.js'
import Async from '../ui/Async.jsx'
import Cover from '../ui/Cover.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './CouncilPreview.css'

export default function CouncilPreview() {
  const { t, lang } = useLanguage()
  const { data, loading, error, reload } = useApi(() => CouncilService.list(), [])
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.councilTitle}</h2>
          <Link className="btn btn--ghost" to="/conseil">{t.readMore}</Link>
        </div>
        <Async loading={loading} error={error} onRetry={reload}>
          {() => (
            <div className="grid grid--3">
              {data.data.slice(0, 3).map((m) => (
                <div key={m.id} className="card council-card">
                  <Cover src={m.photo} className="council-card__avatar" />
                  <h3>{m[`name_${lang}`]}</h3>
                  <p>{m[`position_${lang}`]}</p>
                </div>
              ))}
            </div>
          )}
        </Async>
      </div>
    </section>
  )
}
