import { useAdminT } from '../i18n.js'

export default function Pagination({ meta, onPage }) {
  const { t } = useAdminT()
  if (!meta || meta.last_page <= 1) return null
  return (
    <div className="adm-pagination">
      <button disabled={meta.current_page <= 1} onClick={() => onPage(meta.current_page - 1)}>{t('prev')}</button>
      <span>{t('page')} {meta.current_page} / {meta.last_page}</span>
      <button disabled={meta.current_page >= meta.last_page} onClick={() => onPage(meta.current_page + 1)}>{t('next')}</button>
    </div>
  )
}
