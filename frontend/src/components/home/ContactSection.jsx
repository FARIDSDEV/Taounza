import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { ComplaintsService } from '../../services/api.js'
import { apiError } from '../../utils/format.js'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './ContactSection.css'

// Contact messages are stored as requests of type "Autre", so the Agents handle them
// in the dashboard's Réclamations inbox, and the citizen gets a tracking number.
export default function ContactSection() {
  const { t, lang } = useLanguage()
  const [tracking, setTracking] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const form = e.target
    const fd = new FormData(form)
    fd.append('type', lang === 'ar' ? 'أخرى' : 'Autre')
    setBusy(true); setError('')
    try {
      const res = await ComplaintsService.create(fd)
      setTracking(res.data.data.tracking_number)
      form.reset()
    } catch (err) { setError(apiError(err)) } finally { setBusy(false) }
  }

  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.contactTitle}</h2>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form__row">
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
            <input name="full_name" type="text" placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Nom complet'} required />
            <input name="email" type="email" placeholder={lang === 'ar' ? 'البريد الإلكتروني' : 'E-mail'} required />
          </div>
          <input name="subject" type="text" placeholder={lang === 'ar' ? 'الموضوع' : 'Objet'} required />
          <textarea name="message" rows={5} placeholder={lang === 'ar' ? 'رسالتكم' : 'Votre message'} required />
          <button type="submit" className="btn btn--primary btn--start" disabled={busy}>
            {busy ? t.pages.loading : lang === 'ar' ? 'إرسال' : 'Envoyer'}
          </button>
          {error && <p className="form-error">{error}</p>}
          {tracking && (
            <p className="contact-form__success">
              {lang === 'ar' ? 'تم إرسال رسالتكم. رقم التتبع:' : 'Message envoyé. N° de suivi :'} <strong>{tracking}</strong>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
