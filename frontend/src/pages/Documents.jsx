import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaFilePdf, FaDownload, FaSearch } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { DocumentsService } from '../services/api.js'
import { documentCategories } from '../data/staticContent.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import PublicPagination from '../components/ui/PublicPagination.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './Documents.css'

export default function Documents() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.pages.documentsTitle, description: SEO.documents })
  const p = t.pages
  const [params] = useSearchParams()
  const initialCat = documentCategories.some((c) => c.id === params.get('category')) ? params.get('category') : 'all'
  const [cat, setCat] = useState(initialCat)
  const [q, setQ] = useState('')
  const [debouncedQ, setDebouncedQ] = useState('')
  const [page, setPage] = useState(1)

  // Wait for the visitor to stop typing before hitting the API.
  useEffect(() => {
    const id = setTimeout(() => { setDebouncedQ(q.trim()); setPage(1) }, 350)
    return () => clearTimeout(id)
  }, [q])

  const { data, loading, error, reload } = useApi(
    () => DocumentsService.list({ page, per_page: 10, category: cat === 'all' ? undefined : cat, q: debouncedQ || undefined }),
    [page, cat, debouncedQ]
  )
  const catLabel = (code) => documentCategories.find((c) => c.id === code)?.[`label_${lang}`] ?? code

  return (
    <div>
      <PageHeader title={p.documentsTitle} />
      <section className="section">
        <div className="container">
          <div className="documents-toolbar">
            <div className="documents-search">
              <FaSearch />
              <input type="text" placeholder={p.searchInDocs} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="documents-cats">
              {documentCategories.map((c) => (
                <button key={c.id} className={`documents-cats__btn ${cat === c.id ? 'is-active' : ''}`} onClick={() => { setCat(c.id); setPage(1) }}>
                  {c[`label_${lang}`]}
                </button>
              ))}
            </div>
          </div>

          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                {data.data.length === 0 && <p className="async-state">{p.noResults}</p>}
                <ul className="doc-list">
                  {data.data.map((d) => (
                    <li key={d.id} className="doc-list__item">
                      <span className="doc-list__icon"><FaFilePdf /></span>
                      <div className="doc-list__text">
                        <strong>{d[`title_${lang}`]}</strong>
                        <span>{`${catLabel(d.category)}${d.published_at ? ' · ' + d.published_at : ''}`}</span>
                      </div>
                      <a className="doc-pill" href={d.file_url} target="_blank" rel="noreferrer"><FaDownload /> {p.download}</a>
                    </li>
                  ))}
                </ul>
                <PublicPagination meta={data.meta} onPage={setPage} />
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
