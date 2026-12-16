import { Link } from 'react-router-dom'
import { FaRegCalendarAlt } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import Cover from './Cover.jsx'
import './NewsCard.css'

// One news card, shared by the home slider and the /actualites list.
export default function NewsCard({ item }) {
  const { t, lang } = useLanguage()
  const to = `/actualites/${item.slug}`
  return (
    <article className="card news-card">
      <Link to={to} className="news-card__media" tabIndex={-1} aria-hidden="true">
        <Cover src={item.image} className="news-card__image" />
        {item.category && <span className="news-card__category">{item.category[`name_${lang}`]}</span>}
      </Link>
      <div className="news-card__body">
        <h3><Link to={to}>{item[`title_${lang}`]}</Link></h3>
        <p>{item[`excerpt_${lang}`]}</p>
        <div className="news-card__meta">
          <span className="news-card__icon"><FaRegCalendarAlt /></span>
          <span>{item.published_at}</span>
        </div>
        <Link className="news-card__more" to={to}>{t.readMore}</Link>
      </div>
    </article>
  )
}
