export const formatMoney = (v) => (v === null || v === undefined || v === '' ? '—' : `${Number(v).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} DH`)

const PROJECT_STATUS_KEY = { planned: 'statusPlanned', ongoing: 'statusOngoing', done: 'statusDone', stopped: 'statusStopped' }
export const projectStatusLabel = (t, status) => t.pages[PROJECT_STATUS_KEY[status]] || status

// One readable line out of a Laravel error response (422 validation, 404, network...).
export function apiError(err, fallback = 'Error') {
  const data = err?.response?.data
  if (data?.errors) return Object.values(data.errors).flat().join(' · ')
  return data?.message || err?.message || fallback
}
export const isNotFound = (err) => err?.response?.status === 404

// Only http(s) links may reach an href (blocks javascript: / data: URLs coming from settings).
export const safeUrl = (u) => (typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null)
