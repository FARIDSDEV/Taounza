import { useEffect, useState, useCallback } from 'react'
import { FaEye } from 'react-icons/fa'
import { adminApi, errorMessage } from '../adminApi.js'
import { useAdminT } from '../i18n.js'
import Modal from '../components/Modal.jsx'
import Pagination from '../components/Pagination.jsx'

const STATUSES = ['new', 'processing', 'processed', 'rejected']
const KIND = { new: 'gray', processing: 'clay', processed: 'green', rejected: 'red' }

export default function ComplaintsAdmin() {
  const { t } = useAdminT()
  const [rows, setRows] = useState([])
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(null)
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const res = await adminApi.get('/admin/complaints', { params: { page, status: status || undefined, q: q || undefined } })
      setRows(res.data.data); setMeta(res.data.meta)
    } catch (e) { setError(errorMessage(e)) } finally { setLoading(false) }
  }, [page, status, q])

  useEffect(() => { const id = setTimeout(load, 250); return () => clearTimeout(id) }, [load])

  const openOne = async (row) => {
    try { const r = await adminApi.get(`/admin/complaints/${row.id}`); setOpen(r.data.data); setReply('') }
    catch (e) { setError(errorMessage(e)) }
  }

  const changeStatus = async (value) => {
    try {
      await adminApi.patch(`/admin/complaints/${open.id}/status`, { status: value })
      setOpen({ ...open, status: value }); load()
    } catch (e) { setError(errorMessage(e)) }
  }

  // Attachments are private: fetched with the auth token, never linked directly.
  const downloadAttachment = async () => {
    try {
      const res = await adminApi.get(`/admin/complaints/${open.id}/attachment`, { responseType: 'blob' })
      const ext = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[res.data.type] || 'bin'
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url
      a.download = `${open.tracking_number}.${ext}`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    } catch (err) { setError(errorMessage(err)) }
  }

  const sendReply = async (e) => {
    e.preventDefault(); setBusy(true)
    try {
      const r = await adminApi.post(`/admin/complaints/${open.id}/replies`, { message: reply })
      setOpen(r.data.data); setReply('')
    } catch (err) { setError(errorMessage(err)) } finally { setBusy(false) }
  }

  return (
    <div>
      <div className="adm-pagehead"><h1 className="adm-h1">{t('complaints')}</h1></div>
      <div className="adm-toolbar">
        <input placeholder={t('search')} value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}>
          <option value="">{t('all')}</option>
          {STATUSES.map((s) => <option key={s} value={s}>{t(`st_${s}`)}</option>)}
        </select>
      </div>
      {error && <div className="adm-alert">{error}</div>}

      <div className="adm-card adm-table-wrap">
        {loading ? <div className="adm-empty">{t('loading')}</div> : rows.length === 0 ? <div className="adm-empty">{t('empty')}</div> : (
          <table className="adm-table">
            <thead><tr><th>{t('tracking')}</th><th>{t('from')}</th><th>{t('subject')}</th><th>{t('type')}</th><th>{t('status')}</th><th>{t('date')}</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.tracking_number}</strong></td><td>{r.full_name}</td><td>{r.subject}</td><td>{r.type}</td>
                  <td><span className={`adm-badge adm-badge--${KIND[r.status]}`}>{t(`st_${r.status}`)}</span></td>
                  <td>{r.created_at.slice(0, 10)}</td>
                  <td className="adm-actions"><button onClick={() => openOne(r)} title={t('edit')}><FaEye /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination meta={meta} onPage={setPage} />

      {open && (
        <Modal wide title={`${open.tracking_number} — ${open.subject}`} onClose={() => setOpen(null)}>
          <div className="adm-detail">
            <p><b>{t('from')}:</b> {open.full_name} · <a href={`mailto:${open.email}`}>{open.email}</a>{open.phone && <> · {open.phone}</>}</p>
            <p><b>{t('type')}:</b> {open.type} · <b>{t('date')}:</b> {open.created_at}</p>
            <div className="adm-message">{open.message}</div>
            {open.has_attachment && <p><button type="button" className="btn btn--ghost" onClick={downloadAttachment}>{t('attachment')} ↓</button></p>}

            <label className="adm-field"><span>{t('changeStatus')}</span>
              <select value={open.status} onChange={(e) => changeStatus(e.target.value)}>
                {STATUSES.map((s) => <option key={s} value={s}>{t(`st_${s}`)}</option>)}
              </select>
            </label>

            <h4>{t('replies')}</h4>
            {(open.replies || []).length === 0 && <p className="adm-muted">—</p>}
            {(open.replies || []).map((rp) => (
              <div key={rp.id} className="adm-reply"><small>{rp.user} · {rp.created_at}</small><p>{rp.message}</p></div>
            ))}

            <form onSubmit={sendReply} className="adm-form">
              <textarea rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={t('replyPlaceholder')} required />
              <div className="adm-form__footer"><button className="btn btn--primary" disabled={busy}>{t('sendReply')}</button></div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  )
}
