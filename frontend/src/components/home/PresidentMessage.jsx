import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './PresidentMessage.css'

export default function PresidentMessage() {
  const { t, lang } = useLanguage()
  const cfg = useSettings()
  const message = cfg[`president_message_${lang}`]
  if (!message) return null

  return (
    <section className="section president">
      <div className="container president__inner">
        <div className="president__portrait" aria-hidden="true" />
        <div className="president__text">
          <span className="eyebrow"><ZelligeMark size={16} />{t.presidentTitle}</span>
          <p className="president__quote">“{message}”</p>
          <p className="president__name">{cfg[`president_name_${lang}`]}</p>
        </div>
      </div>
    </section>
  )
}
