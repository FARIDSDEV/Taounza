import { FaFacebookF, FaYoutube, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { FaUserCircle, FaPhoneAlt } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { safeUrl } from '../../utils/format.js'
import './TopBar.css'

function useHijriGregorian() {
  const today = new Date()
  const gregorian = today.toLocaleDateString('ar-MA', { year: 'numeric', month: 'long', day: 'numeric' })
  let hijri = ''
  try {
    hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { year: 'numeric', month: 'long', day: 'numeric' }).format(today)
  } catch (e) { hijri = '' }
  return { hijri, gregorian }
}

export default function TopBar() {
  const { t, toggleLang } = useLanguage()
  const { hijri, gregorian } = useHijriGregorian()
  const cfg = useSettings()

  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__group">
          <a href="/citizen-account" className="topbar__link"><FaUserCircle /> {t.citizenAccount}</a>
          <a href="/contact" className="topbar__link"><FaPhoneAlt /> {t.contactUs}</a>
        </div>

        <div className="topbar__date">
          {hijri && <span>{hijri}</span>}
          {hijri && <span className="topbar__date-sep">•</span>}
          <span>{gregorian}</span>
        </div>

        <div className="topbar__group">
          <button className="topbar__lang" onClick={toggleLang}>{t.switchTo}</button>
          <div className="topbar__social">
            {safeUrl(cfg.social_facebook) && <a href={safeUrl(cfg.social_facebook)} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>}
            {safeUrl(cfg.social_youtube) && <a href={safeUrl(cfg.social_youtube)} target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>}
            {safeUrl(cfg.social_instagram) && <a href={safeUrl(cfg.social_instagram)} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>}
            {safeUrl(cfg.social_x) && <a href={safeUrl(cfg.social_x)} target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>}
          </div>
        </div>
      </div>
    </div>
  )
}
