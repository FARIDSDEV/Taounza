import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Sections fade/slide in as they enter the viewport. Added by JS only, so without JS (or with
// "reduce motion") everything is simply visible.
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const sections = [...document.querySelectorAll('main .section')]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' })

    sections.forEach((el) => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [pathname])
}
