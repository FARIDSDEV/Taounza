import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { ContractsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import { formatMoney } from '../utils/format.js'
import Async from '../components/ui/Async.jsx'
import PublicPagination from '../components/ui/PublicPagination.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import './PublicContracts.css'

const STATUS_LABEL_KEY = { open: 'contractOpen', closed: 'contractClosed', awarded: 'contractAwarded' }

export default function PublicContracts() {
  const { t, lang } = useLanguage()
  useSeo({ title: t.pages.contractsTitle, description: SEO.contracts })
  const p = t.pages
  const [page, setPage] = useState(1)
  const { data, loading, error, reload } = useApi(() => ContractsService.list({ page, per_page: 15 }), [page])

  return (
    <div>
      <PageHeader title={p.contractsTitle} />
      <section className="section">
        <div className="container">
          <Async loading={loading} error={error} onRetry={reload}>
            {() => (
              <>
                <div className="contracts-table-wrap">
                  <table className="contracts-table">
                    <thead>
                      <tr>
                        <th>{p.reference}</th>
                        <th>{lang === 'ar' ? 'العنوان' : 'Intitulé'}</th>
                        <th>{p.budget}</th>
                        <th>{p.publicationDate}</th>
                        <th>{p.deadline}</th>
                        <th>{lang === 'ar' ? 'الحالة' : 'Statut'}</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {data.data.map((c) => (
                        <tr key={c.id}>
                          <td className="contracts-table__ref">{c.reference}</td>
                          <td>{c[`title_${lang}`]}</td>
                          <td>{formatMoney(c.budget)}</td>
                          <td>{c.publication_date}</td>
                          <td>{c.deadline}</td>
                          <td><span className={`contract-status contract-status--${c.status}`}>{p[STATUS_LABEL_KEY[c.status]]}</span></td>
                          <td>{c.document && <a href={c.document} target="_blank" rel="noreferrer">PDF</a>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {data.data.length === 0 && <p className="async-state">{p.noResults}</p>}
                <PublicPagination meta={data.meta} onPage={setPage} />
              </>
            )}
          </Async>
        </div>
      </section>
    </div>
  )
}
