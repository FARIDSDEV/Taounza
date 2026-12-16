import { useLanguage } from '../../context/LanguageContext.jsx'
import './PublicPagination.css'

export default function PublicPagination({ meta, onPage }) {
  const { t } = useLanguage()
  if (!meta || meta.last_page <= 1) return null
  return (
    <div className="pub-pagination">
      <button disabled={meta.current_page <= 1} onClick={() => onPage(meta.current_page - 1)}>{t.pages.prev}</button>
      <span>{meta.current_page} / {meta.last_page}</span>
      <button disabled={meta.current_page >= meta.last_page} onClick={() => onPage(meta.current_page + 1)}>{t.pages.next}</button>
    </div>
  )
}
