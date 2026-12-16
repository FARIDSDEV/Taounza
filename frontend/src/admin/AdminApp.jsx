import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './AuthContext.jsx'
import AdminLayout from './components/AdminLayout.jsx'
import SectionGuard from './components/SectionGuard.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import ComplaintsAdmin from './pages/Complaints.jsx'
import { NewsAdmin, ProjectsAdmin, DocumentsAdmin, CouncilAdmin, UsersAdmin } from './pages/resources.jsx'
import { ContractsAdmin, SessionsAdmin, DeliberationsAdmin, CommitteesAdmin, AlbumsAdmin, GalleryAdmin, VideosAdmin, PagesAdmin, DouarsAdmin, InstitutionsAdmin } from './pages/resources2.jsx'
import SettingsAdmin from './pages/Settings.jsx'
import { useSeo } from '../hooks/useSeo.js'
import './admin.css'

const guard = (section, el) => <SectionGuard section={section}>{el}</SectionGuard>

// Mounted at /admin/* (lazy-loaded, so visitors of the public site never download it).
export default function AdminApp() {
  useSeo({ title: 'Administration', noindex: true })
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="news" element={guard('news', <NewsAdmin />)} />
          <Route path="projects" element={guard('projects', <ProjectsAdmin />)} />
          <Route path="documents" element={guard('documents', <DocumentsAdmin />)} />
          <Route path="council" element={guard('council', <CouncilAdmin />)} />
          <Route path="complaints" element={guard('complaints', <ComplaintsAdmin />)} />
          <Route path="users" element={guard('users', <UsersAdmin />)} />
          <Route path="contracts" element={guard('contracts', <ContractsAdmin />)} />
          <Route path="sessions" element={guard('council', <SessionsAdmin />)} />
          <Route path="deliberations" element={guard('council', <DeliberationsAdmin />)} />
          <Route path="committees" element={guard('council', <CommitteesAdmin />)} />
          <Route path="albums" element={guard('gallery', <AlbumsAdmin />)} />
          <Route path="gallery" element={guard('gallery', <GalleryAdmin />)} />
          <Route path="videos" element={guard('gallery', <VideosAdmin />)} />
          <Route path="pages" element={guard('pages', <PagesAdmin />)} />
          <Route path="douars" element={guard('pages', <DouarsAdmin />)} />
          <Route path="institutions" element={guard('pages', <InstitutionsAdmin />)} />
          <Route path="settings" element={guard('settings', <SettingsAdmin />)} />
          <Route path="soon/:key" element={<ComingSoon />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
