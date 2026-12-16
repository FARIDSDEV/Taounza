import axios from 'axios'

// Public Laravel API client. Set VITE_API_URL in .env (default: local Laravel dev server).
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { Accept: 'application/json' },
})

export const NewsService = {
  list: (params) => api.get('/news', { params }),
  bySlug: (slug) => api.get(`/news/${encodeURIComponent(slug)}`),
}
export const ProjectsService = { list: (params) => api.get('/projects', { params }) }
export const DocumentsService = { list: (params) => api.get('/documents', { params }) }
export const CouncilService = { list: () => api.get('/council-members') }
export const SessionsService = { list: () => api.get('/sessions') }
export const DeliberationsService = { list: (params) => api.get('/deliberations', { params }) }
export const ContractsService = { list: (params) => api.get('/contracts', { params }) }
export const GalleryService = { list: (params) => api.get('/gallery', { params }) }
export const SearchService = { query: (q) => api.get('/search', { params: { q } }) }
export const ComplaintsService = {
  create: (formData) => api.post('/complaints', formData),
  track: (trackingNumber) => api.get(`/complaints/track/${encodeURIComponent(trackingNumber)}`),
}
export const PagesService = { bySlug: (slug) => api.get(`/pages/${encodeURIComponent(slug)}`) }
export const SettingsService = { get: () => api.get('/settings') }
export const DouarsService = { list: () => api.get('/douars') }
export const InstitutionsService = { list: () => api.get('/institutions') }
export const CommitteesService = { list: () => api.get('/committees') }
export const VideosService = { list: () => api.get('/videos') }
export const AlbumsService = { list: () => api.get('/gallery/albums') }
