import { Link } from 'react-router-dom'
import { FaFilePdf, FaDownload } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { DocumentsService } from '../../services/api.js'
import { documentCategories } from '../../data/staticContent.js'
import { useApi } from '../../hooks/useApi.js'
import Async from '../ui/Async.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './DocumentsPreview.css'

export default function DocumentsPreview() {
  const { t, lang } = useLanguage()
  const { data, loading, error, reload } = useApi(() => DocumentsService.list({ per_page: 3 }), [])
  const catLabel = (code) => documentCategories.find((c) => c.id === code)?.[`label_${lang}`] ?? code
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.documentsTitle}</h2>
          <Link className="btn btn--ghost" to="/documents">{t.readMore}</Link>
        </div>
        <Async loading={loading} error={error} onRetry={reload}>
          {() => (
            <ul className="doc-list">
              {data.data.map((d) => (
                <li key={d.id} className="doc-list__item">
                  <span className="doc-list__icon"><FaFilePdf /></span>
                  <div className="doc-list__text">
                    <strong>{d[`title_${lang}`]}</strong>
                    <span>{catLabel(d.category)}</span>
                  </div>
                  <a className="doc-list__download" href={d.file_url} target="_blank" rel="noreferrer" aria-label={t.pages.download}><FaDownload /></a>
                </li>
              ))}
            </ul>
          )}
        </Async>
      </div>
    </section>
  )
}
