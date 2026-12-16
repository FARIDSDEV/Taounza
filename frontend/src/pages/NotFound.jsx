import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import PageHeader from '../components/ui/PageHeader.jsx'

export default function NotFound() {
  const { lang } = useLanguage()
  useSeo({ title: lang === 'ar' ? 'الصفحة غير موجودة' : 'Page introuvable', noindex: true })
  return (
    <div>
      <PageHeader title="404" subtitle={lang === 'ar' ? 'الصفحة المطلوبة غير موجودة.' : 'La page demandée est introuvable.'} />
      <section className="section">
        <div className="container">
          <Link className="btn btn--primary" to="/">{lang === 'ar' ? 'العودة إلى الرئيسية' : 'Retour à l’accueil'}</Link>
        </div>
      </section>
    </div>
  )
}
