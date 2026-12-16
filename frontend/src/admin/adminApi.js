import axios from 'axios'

// Authenticated client for /api/admin/*. The Sanctum token lives in sessionStorage
// (cleared when the tab closes). Expired/invalid token (401) -> automatic logout.
const TOKEN_KEY = 'tz-admin-token'

export const getToken = () => {
  try { return sessionStorage.getItem(TOKEN_KEY) } catch (e) { return null }
}
export const setToken = (token) => {
  try { token ? sessionStorage.setItem(TOKEN_KEY, token) : sessionStorage.removeItem(TOKEN_KEY) } catch (e) { /* ignore */ }
}

export const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { Accept: 'application/json' },
})

adminApi.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let onUnauthorized = () => {}
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn }

adminApi.interceptors.response.use(
  (res) => res,
  (err) => {
    const isLogin = err.config?.url?.includes('/admin/login')
    if (err.response?.status === 401 && !isLogin) onUnauthorized()
    return Promise.reject(err)
  }
)

// Turns a Laravel error response (422 validation, 403, ...) into one readable line.
export function errorMessage(err) {
  const data = err.response?.data
  if (data?.errors) return Object.values(data.errors).flat().join(' · ')
  return data?.message || err.message || 'Error'
}
