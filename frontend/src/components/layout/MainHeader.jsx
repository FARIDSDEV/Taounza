/*import { FaPlay } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './MainHeader.css'

export default function MainHeader() {
  const { t } = useLanguage()
  return (
    <header className="main-header">
      <div className="container main-header__inner">
          <div className="main-header__logo">
            // Replace with the official commune emblem once provided 
            <img src="/assets/Green Vintage Nature Foundation Charity Logo.svg" alt={t.siteName} />
          </div>
          <div className="main-header__titles">
            <h1>{t.siteTitleAr}</h1>
            <p>{t.siteTitleFr}</p>
          </div>
          <a className="main-header__about" href="/commune">
          <span className="play"><FaPlay size={9} /></span>
          {t.aboutCommune}
          </a>
      </div>
    </header>
  )
}*/
import { FaPlay } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './MainHeader.css'

export default function MainHeader() {
  const { t, lang } = useLanguage()

  return (
    <header className="main-header">
      <div className={`container main-header__inner ${lang === 'ar' ? 'is-ar' : 'is-fr'}`}>

        <div className="main-header__brand">

          <div className="main-header__logo">
            <img
              src="/assets/Green Vintage Nature Foundation Charity Logo.svg"
              alt={t.siteName}
            />
          </div>

          <div className="main-header__titles">
            <h1>{t.siteTitleAr}</h1>
            <p>{t.siteTitleFr}</p>
          </div>

        </div>

        <a className="main-header__about" href="/commune">
          <span className="play">
            <FaPlay size={9} />
          </span>
          {t.aboutCommune}
        </a>

      </div>
    </header>
  )
}