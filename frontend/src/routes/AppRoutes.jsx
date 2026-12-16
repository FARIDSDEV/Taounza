import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Commune from '../pages/Commune.jsx'
import Council from '../pages/Council.jsx'
import Projects from '../pages/Projects.jsx'
import Documents from '../pages/Documents.jsx'
import PublicContracts from '../pages/PublicContracts.jsx'
import Complaints from '../pages/Complaints.jsx'
import Tracking from '../pages/Tracking.jsx'
import SearchResults from '../pages/SearchResults.jsx'
import News from '../pages/News.jsx'
import NewsDetail from '../pages/NewsDetail.jsx'
import DynamicPage from '../pages/DynamicPage.jsx'
import GalleryPage from '../pages/GalleryPage.jsx'
import VideosPage from '../pages/VideosPage.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/commune" element={<Commune />} />
      <Route path="/conseil" element={<Council />} />
      <Route path="/projets" element={<Projects />} />
      <Route path="/documents" element={<Documents />} />
      <Route path="/marches-publics" element={<PublicContracts />} />
      <Route path="/services/shakayat" element={<Complaints />} />
      <Route path="/services" element={<Complaints />} />
      <Route path="/contact" element={<Complaints />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/galerie" element={<GalleryPage />} />
      <Route path="/videos" element={<VideosPage />} />
      <Route path="/departements" element={<DynamicPage slug="departements" />} />
      <Route path="/gouvernance" element={<DynamicPage slug="gouvernance" />} />
      <Route path="/observatoire" element={<DynamicPage slug="observatoire" />} />
      <Route path="/p/:slug" element={<DynamicPage />} />
      <Route path="/actualites" element={<News />} />
      <Route path="/actualites/:slug" element={<NewsDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
