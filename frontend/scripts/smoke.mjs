import http from 'node:http'
import { JSDOM } from 'jsdom'

// Smoke test: renders every public route in jsdom against a fake API and checks rendering + SEO tags.
// Run: npm run test:smoke
// ---------- fake Laravel API ----------
const page = (o) => ({ data: o })
const list = (arr) => ({ data: arr, meta: { current_page: 1, last_page: 1, total: arr.length } })
const news = { id: 1, slug: 'test-news', title_ar: 'خبر تجريبي', title_fr: 'Actualité test', excerpt_ar: 'ملخص', excerpt_fr: 'Résumé',
  content_ar: 'محتوى الخبر الكامل '.repeat(20), content_fr: 'Contenu complet '.repeat(20), image: null, category: { id: 1, name_ar: 'إعلانات', name_fr: 'Annonces' },
  published_at: '2026-08-20', featured: true, status: 'published' }
const routes = {
  '/api/settings': page({ contact_phone: '+212 600000000', contact_email: 'c@taounza.ma', contact_address_ar: 'العنوان', contact_address_fr: 'Adresse',
    social_facebook: 'https://facebook.com/x', social_x: 'javascript:alert(1)', stat_population: 12400, stat_area_km2: 96, douars_count: 6, institutions_count: 4,
    president_message_ar: 'كلمة', president_message_fr: 'Message', map_lat: 32.4, map_lng: -6.3 }),
  '/api/news': list([news]),
  '/api/news/test-news': page(news),
  '/api/pages/commune': page({ title_ar: 'تاونزة', title_fr: 'Taounza', content_ar: 'نص الجماعة', content_fr: 'Texte' }),
  '/api/pages/gouvernance': page({ title_ar: 'الحكامة', title_fr: 'Gouvernance', content_ar: 'محتوى الحكامة', content_fr: 'Contenu', meta_description_ar: 'وصف الحكامة', meta_description_fr: 'Desc' }),
  '/api/pages/conseil-competences': page({ content_ar: 'اختصاص 1\nاختصاص 2', content_fr: 'A\nB' }),
}
const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0]
  res.setHeader('Content-Type', 'application/json')
  if (routes[path]) return res.end(JSON.stringify(routes[path]))
  if (path.startsWith('/api/pages/')) { res.statusCode = 404; return res.end('{"message":"Not found"}') }
  if (path.startsWith('/api/news/')) { res.statusCode = 404; return res.end('{"message":"Not found"}') }
  res.end(JSON.stringify(list([])))
})
await new Promise((r) => server.listen(8765, r))
process.env.VITE_API_URL = 'http://127.0.0.1:8765/api'

// ---------- browser globals ----------
const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><head></head><body><div id="root"></div></body></html>', { url: 'https://taounza.ma/', pretendToBeVisual: true })
const w = dom.window
for (const k of ['window', 'document', 'navigator', 'localStorage', 'sessionStorage', 'location', 'history', 'HTMLElement', 'Element', 'Node', 'Event', 'MouseEvent', 'KeyboardEvent', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'HTMLInputElement', 'HTMLIFrameElement', 'SVGElement', 'DocumentFragment', 'Image', 'FormData', 'File', 'URL', 'Blob']) {
  try { Object.defineProperty(globalThis, k, { value: w[k], configurable: true, writable: true }) } catch (e) {}
}
globalThis.IS_REACT_ACT_ENVIRONMENT = false
w.scrollTo = () => {}
w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} })

// ---------- load the app through Vite ----------
const { createServer } = await import('vite')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const React = (await import('react')).default
const { createRoot } = await import('react-dom/client')
const { MemoryRouter } = await import('react-router-dom')
const { LanguageProvider } = await vite.ssrLoadModule('/src/context/LanguageContext.jsx')
const { SettingsProvider } = await vite.ssrLoadModule('/src/context/SettingsContext.jsx')
const App = (await vite.ssrLoadModule('/src/App.jsx')).default

const tests = [
  // route, expected title fragment, expect noindex?, expected text in page
  ['/', 'الموقع الرسمي لجماعة تاونزة', false, 'خبر تجريبي'],
  ['/actualites', 'مستجدات', false, 'خبر تجريبي'],
  ['/actualites/test-news', 'خبر تجريبي', false, 'محتوى الخبر الكامل'],
  ['/actualites/does-not-exist', 'الصفحة غير موجودة', true, 'لم يتم العثور'],
  ['/commune', 'تاونزة', false, 'نص الجماعة'],
  ['/conseil', 'المجلس الجماعي', false, ''],
  ['/projets', 'مشاريع الجماعة', false, ''],
  ['/documents', 'وثائق الجماعة', false, ''],
  ['/marches-publics', 'الصفقات العمومية', false, ''],
  ['/services/shakayat', 'الشكايات والاقتراحات', false, ''],
  ['/tracking', 'تتبع الشكاية', true, ''],
  ['/search?q=test', 'نتائج البحث', true, ''],
  ['/galerie', 'معرض الصور', false, ''],
  ['/videos', 'الفيديوهات', false, ''],
  ['/gouvernance', 'الحكامة', false, 'محتوى الحكامة'],
  ['/p/missing', 'الصفحة غير موجودة', true, 'لم يتم العثور'],
  ['/this/route/does/not/exist', 'الصفحة غير موجودة', true, '404'],
  ['/admin/login', 'Administration', true, ''],
]
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const meta = (sel) => document.head.querySelector(sel)?.getAttribute('content') ?? null
let fails = 0
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + extra}`); if (!ok) fails++ }

const errors = []
const origErr = console.error
console.error = (...a) => { errors.push(a.map(String).join(' ').slice(0, 200)); }

for (const [route, titlePart, noindex, text] of tests) {
  document.head.innerHTML = ''
  document.getElementById('root').innerHTML = ''
  const root = createRoot(document.getElementById('root'))
  root.render(React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(LanguageProvider, null, React.createElement(SettingsProvider, null, React.createElement(App)))))
  await sleep(900)
  const html = document.getElementById('root').innerHTML
  const robots = meta('meta[name="robots"]')
  check(`${route}  renders (no crash)`, html.length > 200, `root length ${html.length}`)
  check(`${route}  title contains "${titlePart}"`, document.title.includes(titlePart), `title="${document.title}"`)
  if (!route.startsWith('/admin')) {
    check(`${route}  has description + og:title + canonical`, !!meta('meta[name="description"]') && !!meta('meta[property="og:title"]') && !!document.head.querySelector('link[rel="canonical"]'))
  }
  check(`${route}  robots ${noindex ? 'noindex' : 'indexable'}`, noindex ? robots === 'noindex, nofollow' : robots === null, `robots=${robots}`)
  if (text) check(`${route}  shows "${text}"`, html.includes(text))
  root.unmount()
}

// ---- specific SEO assertions ----
document.head.innerHTML = ''
let root = createRoot(document.getElementById('root'))
root.render(React.createElement(MemoryRouter, { initialEntries: ['/actualites/test-news'] }, React.createElement(LanguageProvider, null, React.createElement(SettingsProvider, null, React.createElement(App)))))
await sleep(900)
const ld = JSON.parse(document.getElementById('seo-jsonld')?.textContent || 'null')
check('news detail: JSON-LD NewsArticle', ld?.['@type'] === 'NewsArticle' && ld.headline === 'خبر تجريبي')
check('news detail: og:type article', meta('meta[property="og:type"]') === 'article')
check('news detail: og:image absolute', (meta('meta[property="og:image"]') || '').startsWith('https://taounza.ma/og-default.png'))
check('news detail: canonical uses real path', document.head.querySelector('link[rel="canonical"]').href === 'https://taounza.ma/actualites/test-news')
check('news detail: description is plain, <=160 chars', (meta('meta[name="description"]') || '').length <= 160 && (meta('meta[name="description"]') || '').length > 20)
root.unmount()

document.head.innerHTML = ''
root = createRoot(document.getElementById('root'))
root.render(React.createElement(MemoryRouter, { initialEntries: ['/'] }, React.createElement(LanguageProvider, null, React.createElement(SettingsProvider, null, React.createElement(App)))))
await sleep(900)
const org = JSON.parse(document.getElementById('seo-jsonld')?.textContent || 'null')
check('home: JSON-LD GovernmentOrganization with phone from settings', org?.['@type'] === 'GovernmentOrganization' && org.telephone === '+212 600000000')
const hrefs = [...document.querySelectorAll('.topbar__social a, .footer__social a')].map((a) => a.getAttribute('href'))
check('social: https link rendered', hrefs.includes('https://facebook.com/x'))
check('social: javascript: URL from settings is NOT rendered', !hrefs.some((h) => /^javascript:/i.test(h)))
check('honeypot-free home form renders honeypot input hidden', !!document.querySelector('input.hp-field[name="website"]'))
root.unmount()

console.error = origErr
const reactErrors = errors.filter((e) => /Cannot read|is not a function|is not defined|Minified React|Uncaught|The above error/i.test(e))
check('no React runtime errors logged during the whole run', reactErrors.length === 0, reactErrors.slice(0, 3).join(' | '))
console.log(fails === 0 ? '\nALL PASSED' : `\n${fails} FAILED`)
await vite.close(); server.close()
process.exit(fails ? 1 : 0)
