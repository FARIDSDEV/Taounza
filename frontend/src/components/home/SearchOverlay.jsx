import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaTimes, FaSearch } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './SearchOverlay.css'

export default function SearchOverlay({ open, onClose }) {
  const { t } = useLanguage()
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    navigate(`/search?q=${encodeURIComponent(q)}`)
    onClose()
  }

  return (
    <div className="search-overlay" role="dialog" aria-modal="true">
      <button className="search-overlay__close" onClick={onClose} aria-label="close"><FaTimes /></button>
      <form className="search-overlay__form" onSubmit={submit}>
        <FaSearch className="search-overlay__icon" />
        <input
          autoFocus
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.searchPlaceholder}
        />
      </form>
    </div>
  )
}
