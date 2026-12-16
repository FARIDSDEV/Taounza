import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import TopBar from './components/layout/TopBar.jsx'
import MainHeader from './components/layout/MainHeader.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import BackToTop from './components/ui/BackToTop.jsx'
import { useReveal } from './hooks/useReveal.js'
import AppRoutes from './routes/AppRoutes.jsx'

// The dashboard is code-split: public visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

function PublicSite() {
  useReveal()
  return (
    <div className="app-shell">
      <TopBar />
      <MainHeader />
      <Navbar />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
      <Route path="*" element={<PublicSite />} />
    </Routes>
  )
}
