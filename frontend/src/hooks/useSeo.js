import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { SEO } from '../utils/seoText.js'

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/*
 * Keeps <title>, description, canonical, Open Graph, Twitter Card, robots and JSON-LD in sync with the
 * current page AND language. (In production Laravel already sends these tags in the first HTML response
 * for crawlers that do not run JavaScript; this hook keeps them right while the visitor navigates.)
 *
 *   title       page title (suffixed with the site name)      raw: use `title` as is (home page)
 *   description string or { ar, fr }
 *   image       absolute or site-relative URL (default: /og-default.png)
 *   enabled     false while the page data is still loading
 */
export function useSeo({ title, description, image, type = 'website', noindex = false, jsonLd, raw = false, enabled = true } = {}) {
  const { t, lang } = useLanguage()
  const { pathname } = useLocation()
  const jsonKey = jsonLd ? JSON.stringify(jsonLd) : ''
  const desc = typeof description === 'object' && description ? description[lang] : description

  useEffect(() => {
    if (!enabled) return
    const fullTitle = !title ? (lang === 'ar' ? t.siteTitleAr : t.siteTitleFr) : raw ? title : `${title} | ${t.siteName}`
    const text = desc || SEO.default[lang]
    const origin = window.location.origin
    const img = new URL(image || '/og-default.png', origin).href
    const url = origin + pathname

    document.title = fullTitle
    upsertMeta('name', 'description', text)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', t.siteName)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', text)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', img)
    upsertMeta('property', 'og:locale', lang === 'ar' ? 'ar_MA' : 'fr_FR')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', text)
    upsertMeta('name', 'twitter:image', img)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    const robots = document.head.querySelector('meta[name="robots"]')
    if (noindex) upsertMeta('name', 'robots', 'noindex, nofollow')
    else robots?.remove()

    let ld = document.getElementById('seo-jsonld')
    if (jsonKey) {
      if (!ld) {
        ld = document.createElement('script')
        ld.type = 'application/ld+json'
        ld.id = 'seo-jsonld'
        document.head.appendChild(ld)
      }
      ld.textContent = jsonKey // data block, never executed
    } else {
      ld?.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, title, desc, image, type, noindex, raw, jsonKey, lang, pathname, t.siteName])
}
