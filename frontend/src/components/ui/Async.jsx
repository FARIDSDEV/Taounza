import { useLanguage } from '../../context/LanguageContext.jsx'
import './Async.css'

// Loading / error wrapper. `children` is a render function so it only runs once data exists.
export default function Async({ loading, error, onRetry, children }) {
  const { t } = useLanguage()
  if (loading) return <p className="async-state">{t.pages.loading}</p>
  if (error) {
    return (
      <div className="async-state async-state--error">
        <p>{t.pages.loadError}</p>
        {onRetry && <button className="btn btn--ghost" onClick={onRetry}>{t.pages.retry}</button>}
      </div>
    )
  }
  return children()
}
