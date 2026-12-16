import { Link } from 'react-router-dom'
import { FaFacebookF, FaYoutube, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { safeUrl } from '../../utils/format.js'
import './Footer.css'

export default function Footer() {
  const { t, lang, dir } = useLanguage()
  const cfg = useSettings()
  const f = t.footer
  const Chevron = dir === 'rtl' ? FaChevronLeft : FaChevronRight

  const quick = [
    { label: t.nav.home, to: '/' },
    { label: f.presentation, to: '/commune' },
    { label: t.nav.council, to: '/conseil' },
    { label: t.newsTitle, to: '/actualites' },
    { label: f.projects, to: '/projets' },
    { label: f.adminServices, to: '/services' },
    { label: t.pages.contractsTitle, to: '/marches-publics' },
    { label: f.contact, to: '/contact' },
  ]
  const services = [
    { label: f.adminDocs, to: '/documents' },
    { label: f.deliberations, to: '/conseil?tab=deliberations' },
    { label: f.budget, to: '/documents?category=budget' },
    { label: f.notices, to: '/actualites' },
    { label: f.associations, to: '/p/associations' },
    { label: f.complaints, to: '/services/shakayat' },
  ]
  // Only networks that are configured in the dashboard (Paramètres) are shown.
  const socials = [
    ['social_facebook', 'Facebook', FaFacebookF], ['social_youtube', 'YouTube', FaYoutube],
    ['social_instagram', 'Instagram', FaInstagram], ['social_linkedin', 'LinkedIn', FaLinkedinIn], ['social_x', 'X', FaXTwitter],
  ].filter(([key]) => safeUrl(cfg[key]))

  const list = (items) => (
    <ul className="footer__links">
      {items.map((l) => (
        <li key={l.label}><Link to={l.to}><Chevron className="footer__chev" />{l.label}</Link></li>
      ))}
    </ul>
  )

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__about">
          <img className="footer__logo" src="/icon-192.png" alt="" width="72" height="72" />
          <h3>{f.title}</h3>
          <p>{f.about}</p>
        </div>

        <div className="footer__col">
          <h4>{t.footerQuickLinks}</h4>
          {list(quick)}
        </div>

        <div className="footer__col">
          <h4>{t.footerServices}</h4>
          {list(services)}
        </div>

        <div className="footer__col">
          <h4>{t.footerContact}</h4>
          <ul className="footer__contact">
            <li><FaMapMarkerAlt /><span>{cfg[`contact_address_${lang}`] || f.address}</span></li>
            {cfg.contact_email && <li><FaEnvelope /><a href={`mailto:${cfg.contact_email}`}>{cfg.contact_email}</a></li>}
            {cfg.contact_phone && <li><FaPhoneAlt /><span dir="ltr">{cfg.contact_phone}</span></li>}
            <li><FaGlobe /><a href={window.location.origin} dir="ltr">{window.location.hostname}</a></li>
          </ul>
          {socials.length > 0 && (
            <div className="footer__social">
              {socials.map(([key, label, Icon]) => (
                <a key={key} href={safeUrl(cfg[key])} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} {f.title}. {f.copyright}</span>
        </div>
      </div>
    </footer>
  )
}
