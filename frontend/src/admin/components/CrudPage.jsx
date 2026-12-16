import { useEffect, useRef, useState, useCallback } from 'react'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'
import { adminApi, errorMessage } from '../adminApi.js'
import { useAdminT } from '../i18n.js'
import Modal from './Modal.jsx'
import Pagination from './Pagination.jsx'

const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

/*
 * Generic list + create/edit/delete screen driven by a config object:
 *  title, listUrl, adminUrl, columns[], fields[], canEdit/canDelete, loadOne(row), toForm(item),
 *  loadOptions() -> { fieldName: [{value,label}] }, autoSlug { from, to }
 * Forms with a `file` field are sent as multipart (updates use POST + _method=PUT, as PHP
 * cannot parse multipart PUT); all other forms are sent as JSON.
 */
export default function CrudPage({ config }) {
  const { t, pick, lang } = useAdminT()
  const { title, listUrl, adminUrl, columns, fields, canEdit = true, canDelete = true, autoSlug } = config
  const [rows, setRows] = useState([])
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null) // null | 'new' | item
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [options, setOptions] = useState({})
  const slugTouched = useRef(false)
  const hasFile = fields.some((f) => f.type === 'file')

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const res = await adminApi.get(listUrl, { params: { page } })
      setRows(res.data.data); setMeta(res.data.meta || null)
    } catch (e) { setError(errorMessage(e)) } finally { setLoading(false) }
  }, [listUrl, page])

  useEffect(() => { load() }, [load])
  useEffect(() => { config.loadOptions?.().then(setOptions).catch(() => {}) }, []) // eslint-disable-line

  const defaults = () => Object.fromEntries(fields.map((f) => [f.name, f.default ?? (f.type === 'checkbox' ? false : f.type === 'file' ? null : f.type === 'multiselect' ? [] : '')]))

  const openCreate = () => { slugTouched.current = false; setForm(defaults()); setFormError(''); setEditing('new') }

  const openEdit = async (row) => {
    setFormError('')
    try {
      const item = config.loadOne ? await config.loadOne(row) : row
      const base = config.toForm ? config.toForm(item) : Object.fromEntries(fields.filter((f) => f.type !== 'file').map((f) => [f.name, item[f.name] ?? '']))
      slugTouched.current = true
      setForm({ ...defaults(), ...base }); setEditing(item)
    } catch (e) { setError(errorMessage(e)) }
  }

  const change = (name, value) => {
    setForm((prev) => {
      const next = { ...prev, [name]: value }
      if (autoSlug && name === autoSlug.to) slugTouched.current = true
      if (autoSlug && name === autoSlug.from && !slugTouched.current) next[autoSlug.to] = slugify(value)
      return next
    })
  }

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true); setFormError('')
    const isNew = editing === 'new'
    try {
      if (hasFile) {
        const fd = new FormData()
        fields.forEach((f) => {
          const v = form[f.name]
          if (f.type === 'file') { if (v instanceof File) fd.append(f.name, v) }
          else if (f.type === 'checkbox') fd.append(f.name, v ? 1 : 0)
          else if (v !== null && v !== undefined) fd.append(f.name, v)
        })
        if (isNew) await adminApi.post(adminUrl, fd)
        else { fd.append('_method', 'PUT'); await adminApi.post(`${adminUrl}/${editing.id}`, fd) }
      } else {
        const body = { ...form }
        if (!isNew && !body.password) delete body.password
        if (isNew) await adminApi.post(adminUrl, body)
        else await adminApi.put(`${adminUrl}/${editing.id}`, body)
      }
      setEditing(null); load()
    } catch (err) { setFormError(errorMessage(err)) } finally { setSaving(false) }
  }

  const remove = async (row) => {
    if (!window.confirm(t('confirmDelete'))) return
    try { await adminApi.delete(`${adminUrl}/${row.id}`); load() } catch (e) { setError(errorMessage(e)) }
  }

  const isNew = editing === 'new'

  return (
    <div>
      <div className="adm-pagehead">
        <h1 className="adm-h1">{pick(title)}</h1>
        {config.canCreate !== false && <button className="btn btn--primary" onClick={openCreate}><FaPlus /> {t('add')}</button>}
      </div>

      {error && <div className="adm-alert">{error}</div>}

      <div className="adm-card adm-table-wrap">
        {loading ? <div className="adm-empty">{t('loading')}</div> : rows.length === 0 ? <div className="adm-empty">{t('empty')}</div> : (
          <table className="adm-table">
            <thead>
              <tr>{columns.map((c, i) => <th key={i}>{pick(c.label)}</th>)}<th>{t('actions')}</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((c, i) => <td key={i}>{c.render(row, { t, lang })}</td>)}
                  <td className="adm-actions">
                    {canEdit && <button title={t('edit')} onClick={() => openEdit(row)}><FaEdit /></button>}
                    {canDelete && <button title={t('delete')} className="is-danger" onClick={() => remove(row)}><FaTrash /></button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination meta={meta} onPage={setPage} />

      {editing && (
        <Modal title={`${isNew ? t('add') : t('edit')} — ${pick(title)}`} onClose={() => setEditing(null)} wide>
          <form className="adm-form" onSubmit={submit}>
            <div className="adm-form__grid">
              {fields.map((f) => {
                const opts = f.options || options[f.name] || []
                const required = f.required || (f.requiredOnCreate && isNew)
                return (
                  <label key={f.name} className={`adm-field ${f.full || f.type === 'textarea' || f.type === 'multiselect' ? 'is-full' : ''} ${f.type === 'checkbox' ? 'is-check' : ''}`}>
                    <span>{pick(f.label)}{required && ' *'}</span>
                    {f.type === 'textarea' ? (
                      <textarea rows={f.rows || 5} value={form[f.name] ?? ''} required={required} onChange={(e) => change(f.name, e.target.value)} />
                    ) : f.type === 'select' ? (
                      <select value={form[f.name] ?? ''} required={required} onChange={(e) => change(f.name, e.target.value)}>
                        {!required && <option value="">—</option>}
                        {opts.map((o) => <option key={o.value} value={o.value}>{pick(o.label)}</option>)}
                      </select>
                    ) : f.type === 'multiselect' ? (
                      <div className="adm-multi">
                        {opts.map((o) => {
                          const checked = (form[f.name] || []).includes(o.value)
                          return (
                            <label key={o.value}>
                              <input type="checkbox" checked={checked}
                                onChange={() => change(f.name, checked ? form[f.name].filter((v) => v !== o.value) : [...(form[f.name] || []), o.value])} />
                              {pick(o.label)}
                            </label>
                          )
                        })}
                      </div>
                    ) : f.type === 'checkbox' ? (
                      <input type="checkbox" checked={!!form[f.name]} onChange={(e) => change(f.name, e.target.checked)} />
                    ) : f.type === 'file' ? (
                      <>
                        <input type="file" accept={f.accept} required={required} onChange={(e) => change(f.name, e.target.files[0] || null)} />
                        {!isNew && <small>{t('keepFile')}</small>}
                      </>
                    ) : (
                      <input type={f.type || 'text'} value={form[f.name] ?? ''} required={required} min={f.min} max={f.max}
                        autoComplete={f.type === 'password' ? 'new-password' : undefined} onChange={(e) => change(f.name, e.target.value)} />
                    )}
                  </label>
                )
              })}
            </div>
            {formError && <div className="adm-alert">{formError}</div>}
            <div className="adm-form__footer">
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>{t('cancel')}</button>
              <button className="btn btn--primary" disabled={saving}>{saving ? t('loading') : t('save')}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
