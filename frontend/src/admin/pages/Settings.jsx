import { useEffect, useState } from 'react'
import { adminApi, errorMessage } from '../adminApi.js'
import { useAdminT } from '../i18n.js'

const L = (ar, fr) => [ar, fr]
// Mirrors the whitelist in SettingController::RULES.
const GROUPS = [
  { title: L('معلومات الاتصال', 'Coordonnées'), fields: [
    ['contact_phone', L('الهاتف', 'Téléphone')], ['contact_email', L('البريد الإلكتروني', 'E-mail'), 'email'],
    ['contact_address_ar', L('العنوان (عربي)', 'Adresse (arabe)')], ['contact_address_fr', L('العنوان (فرنسي)', 'Adresse (français)')],
  ] },
  { title: L('شبكات التواصل (روابط كاملة https://)', 'Réseaux sociaux (liens complets https://)'), fields: [
    ['social_facebook', 'Facebook', 'url'], ['social_youtube', 'YouTube', 'url'], ['social_instagram', 'Instagram', 'url'], ['social_linkedin', 'LinkedIn', 'url'], ['social_x', 'X', 'url'],
  ] },
  { title: L('كلمة الرئيس', 'Mot du président'), fields: [
    ['president_name_ar', L('الصفة (عربي)', 'Fonction (arabe)')], ['president_name_fr', L('الصفة (فرنسي)', 'Fonction (français)')],
    ['president_message_ar', L('الكلمة (عربي)', 'Message (arabe)'), 'textarea'], ['president_message_fr', L('الكلمة (فرنسي)', 'Message (français)'), 'textarea'],
  ] },
  { title: L('معطيات الجماعة', 'Chiffres clés'), fields: [
    ['stat_population', L('عدد السكان', 'Population'), 'number'], ['stat_area_km2', L('المساحة (كم²)', 'Superficie (km²)'), 'number'],
    ['stat_altitude_m', L('الارتفاع (م)', 'Altitude (m)'), 'number'],
    ['province_ar', L('الإقليم (عربي)', 'Province (arabe)')], ['province_fr', L('الإقليم (فرنسي)', 'Province (français)')],
    ['region_ar', L('الجهة (عربي)', 'Région (arabe)')], ['region_fr', L('الجهة (فرنسي)', 'Région (français)')],
  ] },
  { title: L('موقع الخريطة', 'Position sur la carte'), fields: [
    ['map_lat', L('خط العرض (Latitude)', 'Latitude'), 'number'], ['map_lng', L('خط الطول (Longitude)', 'Longitude'), 'number'],
  ] },
]

export default function SettingsAdmin() {
  const { t, pick } = useAdminT()
  const [form, setForm] = useState(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    adminApi.get('/admin/settings').then((r) => setForm(Object.fromEntries(Object.entries(r.data.data).map(([k, v]) => [k, v ?? ''])))).catch((e) => setError(errorMessage(e)))
  }, [])

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError(''); setSaved(false)
    try { await adminApi.put('/admin/settings', form); setSaved(true) } catch (err) { setError(errorMessage(err)) } finally { setBusy(false) }
  }

  if (!form) return error ? <div className="adm-alert">{error}</div> : <div className="adm-center">{t('loading')}</div>

  return (
    <form onSubmit={submit}>
      <div className="adm-pagehead">
        <h1 className="adm-h1">{t('settings')}</h1>
        <button className="btn btn--primary" disabled={busy}>{busy ? t('loading') : t('save')}</button>
      </div>
      {error && <div className="adm-alert">{error}</div>}
      {saved && <div className="adm-alert adm-alert--ok">{t('saved')}</div>}

      {GROUPS.map((g, i) => (
        <section key={i} className="adm-card" style={{ marginBottom: 16 }}>
          <h3>{pick(g.title)}</h3>
          <div className="adm-form__grid">
            {g.fields.map(([name, label, type]) => (
              <label key={name} className={`adm-field ${type === 'textarea' ? 'is-full' : ''}`}>
                <span>{pick(label)}</span>
                {type === 'textarea'
                  ? <textarea rows={4} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
                  : <input type={type || 'text'} step={type === 'number' ? 'any' : undefined} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />}
              </label>
            ))}
          </div>
        </section>
      ))}
    </form>
  )
}
