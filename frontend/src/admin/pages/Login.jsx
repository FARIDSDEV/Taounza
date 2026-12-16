import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'
import { useAdminT } from '../i18n.js'
import { errorMessage } from '../adminApi.js'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function Login() {
  const { user, login } = useAuth()
  const { t } = useAdminT()
  const { toggleLang, lang } = useLanguage()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      await login(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(errorMessage(err))
    } finally { setBusy(false) }
  }

  return (
    <div className="adm-login">
      <form className="adm-login__card" onSubmit={submit}>
        <button type="button" className="adm-login__lang" onClick={toggleLang}>{lang === 'ar' ? 'Français' : 'العربية'}</button>
        <h1>{t('login')}</h1>
        <p>{t('loginSub')}</p>
        <label>{t('email')}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus autoComplete="username" /></label>
        <label>{t('password')}<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
        {error && <div className="adm-alert">{error}</div>}
        <button className="btn btn--primary" disabled={busy}>{busy ? t('signingIn') : t('signIn')}</button>
      </form>
    </div>
  )
}
