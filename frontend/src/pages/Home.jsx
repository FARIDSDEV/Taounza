import { useLanguage } from '../context/LanguageContext.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import Hero from '../components/home/Hero.jsx'
import QuickAccess from '../components/home/QuickAccess.jsx'
import NewsSlider from '../components/home/NewsSlider.jsx'
import PresidentMessage from '../components/home/PresidentMessage.jsx'
import ProjectsPreview from '../components/home/ProjectsPreview.jsx'
import CouncilPreview from '../components/home/CouncilPreview.jsx'
import DocumentsPreview from '../components/home/DocumentsPreview.jsx'
import Statistics from '../components/home/Statistics.jsx'
import Gallery from '../components/home/Gallery.jsx'
import MapSection from '../components/home/MapSection.jsx'
import ContactSection from '../components/home/ContactSection.jsx'

export default function Home() {
  const { t, lang } = useLanguage()
  const cfg = useSettings()

  useSeo({
    title: lang === 'ar' ? t.siteTitleAr : t.siteTitleFr,
    raw: true,
    description: SEO.home,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'GovernmentOrganization',
      name: 'الجماعة الترابية تاونزة',
      alternateName: 'Commune de Taounza',
      url: window.location.origin,
      logo: `${window.location.origin}/og-default.png`,
      ...(cfg.contact_phone && { telephone: cfg.contact_phone }),
      ...(cfg.contact_email && { email: cfg.contact_email }),
      ...(cfg.contact_address_ar && { address: { '@type': 'PostalAddress', streetAddress: cfg.contact_address_ar, addressCountry: 'MA' } }),
    },
  })

  return (
    <>
      <Hero />
      <QuickAccess />
      <NewsSlider />
      <PresidentMessage />
      <ProjectsPreview />
      <CouncilPreview />
      <DocumentsPreview />
      <Statistics />
      <Gallery />
      <MapSection />
      <ContactSection />
    </>
  )
}
