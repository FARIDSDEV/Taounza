import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaChevronDown, FaBars, FaTimes, FaSearch, FaHome } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import SearchOverlay from '../home/SearchOverlay.jsx'
import './Navbar.css'

// Dropdown entries deep-link to a tab / category of the target page (?tab= / ?category=).
const COUNCIL_TABS = ['president', 'members', 'committees', 'sessions', 'deliberations']
const DOC_CATEGORIES = ['decision', 'pv', 'rapport', 'reglement', 'budget']

export default function Navbar() {
  const { t, lang } = useLanguage()
  const { pathname } = useLocation()
  const isActive = (to) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/'))
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [stuck, setStuck] = useState(false)

  // The compact logo only appears once the big banner has scrolled away.
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 220)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const items = [
    { key: 'taounza', label: t.nav.taounza, to: '/commune' },
    { key: 'council', label: t.nav.council, to: '/conseil', sub: t.councilSub.map((label, i) => ({ label, to: `/conseil?tab=${COUNCIL_TABS[i]}` })) },
    { key: 'departments', label: t.nav.departments, to: '/departements' },
    { key: 'eservices', label: t.nav.eservices, to: '/services', sub: t.eservicesSub.map((label) => ({ label, to: '/services/shakayat' })) },
    { key: 'documents', label: t.nav.documents, to: '/documents', sub: t.docsSub.map((label, i) => ({ label, to: `/documents?category=${DOC_CATEGORIES[i]}` })) },
    { key: 'governance', label: t.nav.governance, to: '/gouvernance' },
    { key: 'urbanObs', label: t.nav.urbanObs, to: '/observatoire' },
  ]
  const close = () => setOpen(false)

  return (
    <nav className={`navbar navbar--${lang} ${stuck ? 'is-stuck' : ''}`}>
      <div className="container navbar__inner">
        <button className="navbar__burger" onClick={() => setOpen((o) => !o)} aria-label="menu" aria-expanded={open}>
          {open ? <FaTimes /> : <FaBars />}
        </button>

        <Link to="/" className="navbar__logo" aria-label={t.siteName} onClick={close}>
          <img src="/icon-192.png" alt="" width="46" height="46" />
        </Link>

        <ul className={`navbar__list ${open ? 'is-open' : ''}`}>
          <li>
            <Link to="/" className={`navbar__link ${isActive('/') ? 'is-active' : ''}`} onClick={close}>
              <FaHome /> {t.nav.home}
            </Link>
          </li>
          {items.map((item) => (
            <li
              key={item.key}
              className="navbar__item"
              onMouseEnter={() => setActiveDropdown(item.key)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link to={item.to} className={`navbar__link ${isActive(item.to) ? 'is-active' : ''}`} onClick={close}>
                {item.label} {item.sub && <FaChevronDown size={10} />}
              </Link>
              {item.sub && (
                <ul className={`navbar__dropdown ${activeDropdown === item.key ? 'is-visible' : ''}`}>
                  {item.sub.map((s) => (
                    <li key={s.label}><Link to={s.to} onClick={close}>{s.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="navbar__cta-item">
            <Link to="/services/shakayat" className="btn btn--primary" onClick={close}>{t.nav.cta}</Link>
          </li>
        </ul>

        <div className="navbar__actions">
          <button className="navbar__search-btn" onClick={() => setSearchOpen(true)} aria-label="search">
            <FaSearch />
          </button>

        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </nav>
  )
}
