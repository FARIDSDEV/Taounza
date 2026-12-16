import { useState } from 'react'
import { NavLink, Outlet, Navigate, Link } from 'react-router-dom'
import { FaChartPie, FaNewspaper, FaFileAlt, FaProjectDiagram, FaFolderOpen, FaImages, FaVideo, FaUsers, FaUserTie, FaLayerGroup, FaCalendarAlt, FaGavel, FaFileContract, FaInbox, FaCog, FaBars, FaSignOutAlt, FaExternalLinkAlt, FaHome, FaLandmark } from 'react-icons/fa'
import { useAuth } from '../AuthContext.jsx'
import { useAdminT } from '../i18n.js'
import { useLanguage } from '../../context/LanguageContext.jsx'

// `section` ties each entry to User::ROLE_SECTIONS on the backend; `soon` = API not built yet.
const MENU = [
  { group: null, items: [{ key: 'dashboard', to: '/admin', icon: FaChartPie, end: true }] },
  { group: 'content', items: [
    { key: 'news', to: '/admin/news', icon: FaNewspaper, section: 'news' },
    { key: 'pages', to: '/admin/pages', icon: FaFileAlt, section: 'pages' },
    { key: 'douars', to: '/admin/douars', icon: FaHome, section: 'pages' },
    { key: 'institutions', to: '/admin/institutions', icon: FaLandmark, section: 'pages' },
    { key: 'projects', to: '/admin/projects', icon: FaProjectDiagram, section: 'projects' },
    { key: 'documents', to: '/admin/documents', icon: FaFolderOpen, section: 'documents' },
    { key: 'gallery', to: '/admin/gallery', icon: FaImages, section: 'gallery' },
    { key: 'albums', to: '/admin/albums', icon: FaImages, section: 'gallery' },
    { key: 'videos', to: '/admin/videos', icon: FaVideo, section: 'gallery' },
  ] },
  { group: 'council', items: [
    { key: 'members', to: '/admin/council', icon: FaUserTie, section: 'council' },
    { key: 'committees', to: '/admin/committees', icon: FaLayerGroup, section: 'council' },
    { key: 'sessions', to: '/admin/sessions', icon: FaCalendarAlt, section: 'council' },
    { key: 'deliberations', to: '/admin/deliberations', icon: FaGavel, section: 'council' },
  ] },
  { group: null, items: [
    { key: 'contracts', to: '/admin/contracts', icon: FaFileContract, section: 'contracts' },
    { key: 'complaints', to: '/admin/complaints', icon: FaInbox, section: 'complaints' },
    { key: 'users', to: '/admin/users', icon: FaUsers, section: 'users' },
    { key: 'settings', to: '/admin/settings', icon: FaCog, section: 'settings' },
  ] },
]

export default function AdminLayout() {
  const { user, checking, logout, can } = useAuth()
  const { t } = useAdminT()
  const { toggleLang, lang } = useLanguage()
  const [open, setOpen] = useState(false)

  if (checking) return <div className="adm-center">{t('loading')}</div>
  if (!user) return <Navigate to="/admin/login" replace />

  return (
    <div className="adm">
      <aside className={`adm-sidebar ${open ? 'is-open' : ''}`}>
        <div className="adm-brand">{lang === 'ar' ? 'جماعة تاونزة' : 'Commune Taounza'}</div>
        <nav>
          {MENU.map((g, gi) => {
            const items = g.items.filter((it) => !it.section || can(it.section))
            if (!items.length) return null
            return (
              <div key={gi} className="adm-group">
                {g.group && <div className="adm-group__title">{t(g.group)}</div>}
                {items.map((it) => (
                  <NavLink
                    key={it.key}
                    to={it.soon ? `/admin/soon/${it.key}` : it.to}
                    end={it.end}
                    className={({ isActive }) => `adm-link ${isActive ? 'is-active' : ''}`}
                    onClick={() => setOpen(false)}
                  >
                    <it.icon /> <span>{t(it.key)}</span>
                    {it.soon && <em className="adm-soon">{t('comingSoon')}</em>}
                  </NavLink>
                ))}
              </div>
            )
          })}
        </nav>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <button className="adm-burger" onClick={() => setOpen((o) => !o)} aria-label="menu"><FaBars /></button>
          <div className="adm-topbar__right">
            <Link to="/" target="_blank" className="adm-top-btn"><FaExternalLinkAlt size={11} /> {t('viewSite')}</Link>
            <button className="adm-top-btn" onClick={toggleLang}>{lang === 'ar' ? 'Français' : 'العربية'}</button>
            <span className="adm-user">{user.name} <small>{t(`role_${user.role}`)}</small></span>
            <button className="adm-top-btn adm-top-btn--danger" onClick={logout}><FaSignOutAlt /> {t('logout')}</button>
          </div>
        </header>
        <main className="adm-content"><Outlet /></main>
      </div>
    </div>
  )
}
