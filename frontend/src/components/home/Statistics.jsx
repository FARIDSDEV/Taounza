import { FaHome, FaUsers, FaMountain, FaLandmark } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import './Statistics.css'

export default function Statistics() {
  const { t, lang } = useLanguage()
  const cfg = useSettings()
  if (cfg.douars_count === undefined) return null // settings not loaded (or API down)

  const num = (v) => (v === null || v === undefined || v === '' ? '—' : Number(v).toLocaleString('fr-FR'))
  const items = [
    { id: 1, Icon: FaHome, value: num(cfg.douars_count), label: lang === 'ar' ? 'دوار' : 'Douars' },
    { id: 2, Icon: FaUsers, value: num(cfg.stat_population), label: lang === 'ar' ? 'نسمة' : 'Habitants' },
    { id: 3, Icon: FaMountain, value: cfg.stat_area_km2 ? `${num(cfg.stat_area_km2)} ${lang === 'ar' ? 'كم²' : 'km²'}` : '—', label: lang === 'ar' ? 'المساحة' : 'Superficie' },
    { id: 4, Icon: FaLandmark, value: num(cfg.institutions_count), label: lang === 'ar' ? 'مؤسسات' : 'Établissements' },
  ]
  return (
    <section className="section stats">
      <div className="container">
        <h2 className="stats__title">{t.statsTitle}</h2>
        <div className="grid grid--4">
          {items.map(({ id, Icon, value, label }) => (
            <div key={id} className="stat-card">
              <span className="stat-card__icon"><Icon /></span>
              <strong className="stat-card__value">{value}</strong>
              <span className="stat-card__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
