/*import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Hero.css'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <span className="eyebrow">{t.siteName}</span>
          <h2 className="hero__title">{t.hero.title}</h2>
          <p className="hero__subtitle">{t.hero.subtitle}</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/commune">{t.hero.cta1}</Link>
            <Link className="btn btn--secondary" to="/actualites">{t.hero.cta2}</Link>
          </div>
        </div>
        <div className="hero__media">
          <img src="/OIP.webp" alt={t.siteName} width="400" height="200" />
        </div>
      </div>
    </section>
  )
}*/
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Hero.css'
export default function Hero() {
  const { t, lang } = useLanguage()

  return (
    <section className={`hero ${lang === 'ar' ? 'hero--rtl' : 'hero--ltr'}`}>
      <div className="container hero__grid">

        <div className="hero__text">
          {/* <span className="eyebrow">{t.siteName}</span> */}

          <h2 className="hero__title">{t.hero.title}</h2>

          <p className="hero__subtitle">{t.hero.subtitle}</p>

          <div className="hero__actions">
            <Link className="btn btn--primary"  to="/commune">
              {t.hero.cta1}
            </Link>

            <Link className="btn btn--secondary" to="/actualites">
              {t.hero.cta2}
            </Link>
          </div>
        </div>

        <div className="hero__media">
          <img src="/OIP.webp" alt={t.siteName} />
        </div>

      </div>
    </section>
  )
}
