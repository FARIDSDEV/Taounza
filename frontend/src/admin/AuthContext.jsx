import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { adminApi, getToken, setToken, setUnauthorizedHandler } from './adminApi.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(!!getToken())

  const clear = useCallback(() => { setToken(null); setUser(null) }, [])

  useEffect(() => {
    setUnauthorizedHandler(clear)
    if (!getToken()) return
    adminApi.get('/admin/me')
      .then((res) => setUser(res.data.data))
      .catch(clear)
      .finally(() => setChecking(false))
  }, [clear])

  const login = async (email, password) => {
    const res = await adminApi.post('/admin/login', { email, password })
    setToken(res.data.token)
    setUser(res.data.user.data ?? res.data.user)
  }

  const logout = async () => {
    try { await adminApi.post('/admin/logout') } catch (e) { /* token may already be invalid */ }
    clear()
  }

  const can = (section) => !!user?.sections?.includes(section)

  return (
    <AuthContext.Provider value={{ user, checking, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
