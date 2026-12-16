import { Link } from 'react-router-dom'
import { FaFileAlt, FaInfoCircle, FaFolderOpen, FaGavel, FaSearchLocation, FaMapMarkedAlt } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { quickAccess } from '../../data/staticContent.js'
import './QuickAccess.css'

const ICONS = [FaFileAlt, FaInfoCircle, FaFolderOpen, FaGavel, FaSearchLocation, FaMapMarkedAlt]

export default function QuickAccess() {
  const { t, lang } = useLanguage()
  return (
    <section className="quick-access">
      <div className="container">
        <div className="quick-access__grid">
          {quickAccess.map((item, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <Link key={item.id} to={item.href} className="quick-access__item">
                <span className="quick-access__icon"><Icon /></span>
                <span>{lang === 'ar' ? item.label_ar : item.label_fr}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
