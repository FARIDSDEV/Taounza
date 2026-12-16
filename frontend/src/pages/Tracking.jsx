import { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { ComplaintsService } from '../services/api.js'
import { apiError, isNotFound } from '../utils/format.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import './Tracking.css'

export default function Tracking() {
  const { t } = useLanguage()
  useSeo({ title: t.pages.trackingTitle, noindex: true })
  const p = t.pages
  const [value, setValue] = useState('')
  const [complaint, setComplaint] = useState(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const STATUS_LABEL = { new: p.statusNew, processing: p.statusProcessing, processed: p.statusProcessed, rejected: p.statusRejected }

  const submit = async (e) => {
    e.preventDefault()
    const key = value.trim().toUpperCase()
    if (!key) return
    setBusy(true); setComplaint(null); setMessage('')
    try {
      const res = await ComplaintsService.track(key)
      setComplaint(res.data.data)
    } catch (err) {
      setMessage(isNotFound(err) ? p.trackingNotFound : apiError(err))
    } finally { setBusy(false) }
  }

  return (
    <div>
      <PageHeader title={p.trackingTitle} subtitle={p.trackingSubtitle} />
      <section className="section">
        <div className="container tracking-container">
          <form className="tracking-form" onSubmit={submit}>
            <FaSearch />
            <input type="text" placeholder={p.trackingPlaceholder} value={value} onChange={(e) => setValue(e.target.value)} />
            <button type="submit" className="btn btn--primary" disabled={busy}>{busy ? p.loading : p.trackButton}</button>
          </form>

          {message && <p className="tracking-notfound">{message}</p>}

          {complaint && (
            <div className={`tracking-result tracking-result--${complaint.status}`}>
              <span className="tracking-result__number">{complaint.tracking_number}</span>
              <span>{complaint.subject} · {complaint.created_at}</span>
              <span className="tracking-result__status">{STATUS_LABEL[complaint.status]}</span>
              {complaint.replies?.length > 0 && (
                <div className="tracking-replies">
                  <strong>{p.replies}</strong>
                  {complaint.replies.map((r, i) => (
                    <div key={i} className="tracking-replies__item"><small>{r.created_at}</small><p>{r.message}</p></div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
