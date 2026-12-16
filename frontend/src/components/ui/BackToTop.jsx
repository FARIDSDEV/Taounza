import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './BackToTop.css'

export default function BackToTop() {
  const { t } = useLanguage()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null
  return (
    <button className="back-to-top" aria-label={t.pages.backToTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <FaArrowUp />
    </button>
  )
}
