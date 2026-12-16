import { adminApi } from '../adminApi.js'
import CrudPage from '../components/CrudPage.jsx'

// Dashboard sections built on the generic CRUD API (/admin/<resource>).
const L = (ar, fr) => [ar, fr]
const badge = (kind, text) => <span className={`adm-badge adm-badge--${kind}`}>{text}</span>
const img = (url) => (url ? <img className="adm-thumb" src={url} alt="" /> : <span className="adm-muted">—</span>)
const pdf = (url, label) => (url ? <a href={url} target="_blank" rel="noreferrer">{label}</a> : <span className="adm-muted">—</span>)
const fetchOptions = (url, map) => adminApi.get(url, { params: { per_page: 100 } }).then((r) => r.data.data.map(map))

const CONTRACT_STATUS = {
  open: { kind: 'green', label: L('مفتوحة', 'Ouvert') },
  closed: { kind: 'gray', label: L('مغلقة', 'Clôturé') },
  awarded: { kind: 'clay', label: L('مرساة', 'Attribué') },
}

export function ContractsAdmin() {
  return <CrudPage config={{
    title: L('الصفقات العمومية', 'Marchés publics'),
    listUrl: '/admin/contracts', adminUrl: '/admin/contracts',
    columns: [
      { label: L('المرجع', 'Référence'), render: (r) => <strong>{r.reference}</strong> },
      { label: L('العنوان', 'Intitulé'), render: (r, { lang }) => r[`title_${lang}`] },
      { label: L('الميزانية', 'Budget'), render: (r) => (r.budget ? `${Number(r.budget).toLocaleString('fr-FR')} DH` : '—') },
      { label: L('آخر أجل', 'Date limite'), render: (r) => r.deadline },
      { label: L('الحالة', 'Statut'), render: (r, { lang }) => badge(CONTRACT_STATUS[r.status]?.kind, CONTRACT_STATUS[r.status]?.label[lang === 'ar' ? 0 : 1]) },
      { label: L('الملف', 'Fichier'), render: (r) => pdf(r.document_url, 'PDF') },
    ],
    fields: [
      { name: 'reference', label: L('المرجع (AO-2026-01)', 'Référence (AO-2026-01)'), required: true },
      { name: 'status', label: L('الحالة', 'Statut'), type: 'select', required: true, default: 'open',
        options: Object.entries(CONTRACT_STATUS).map(([value, v]) => ({ value, label: v.label })) },
      { name: 'title_ar', label: L('العنوان (عربي)', 'Intitulé (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Intitulé (français)'), required: true },
      { name: 'budget', label: L('الميزانية (DH)', 'Budget (DH)'), type: 'number', min: 0 },
      { name: 'publication_date', label: L('تاريخ النشر', 'Date de publication'), type: 'date', required: true },
      { name: 'deadline', label: L('آخر أجل', 'Date limite'), type: 'date', required: true },
      { name: 'document', label: L('ملف PDF (دفتر التحملات / النتائج)', 'Fichier PDF (CPS / résultats)'), type: 'file', accept: 'application/pdf' },
      { name: 'description', label: L('وصف', 'Description'), type: 'textarea', rows: 3 },
    ],
  }} />
}

export function SessionsAdmin() {
  return <CrudPage config={{
    title: L('دورات المجلس', 'Sessions du conseil'),
    listUrl: '/admin/sessions', adminUrl: '/admin/sessions',
    columns: [
      { label: L('النوع', 'Type'), render: (r, { lang }) => <strong>{r[`type_${lang}`]}</strong> },
      { label: L('التاريخ', 'Date'), render: (r) => r.session_date },
      { label: L('نقط جدول الأعمال', 'Points à l’ordre du jour'), render: (r) => r.agenda_items_count },
      { label: L('المحضر', 'PV'), render: (r) => pdf(r.minutes_file_url, 'PDF') },
    ],
    fields: [
      { name: 'type_ar', label: L('النوع (عربي)', 'Type (arabe)'), required: true, default: 'دورة عادية' },
      { name: 'type_fr', label: L('النوع (فرنسي)', 'Type (français)'), required: true, default: 'Session ordinaire' },
      { name: 'session_date', label: L('تاريخ الدورة', 'Date de la session'), type: 'date', required: true },
      { name: 'agenda_items_count', label: L('عدد النقط', 'Nombre de points'), type: 'number', min: 0, required: true, default: 0 },
      { name: 'minutes_file', label: L('محضر الدورة (PDF)', 'Procès-verbal (PDF)'), type: 'file', accept: 'application/pdf' },
    ],
  }} />
}

export function DeliberationsAdmin() {
  return <CrudPage config={{
    title: L('المقررات', 'Délibérations'),
    listUrl: '/admin/deliberations', adminUrl: '/admin/deliberations',
    loadOptions: async () => ({
      council_session_id: await fetchOptions('/admin/sessions', (s) => ({ value: s.id, label: [`${s.type_ar} — ${s.session_date}`, `${s.type_fr} — ${s.session_date}`] })),
    }),
    columns: [
      { label: L('المرجع', 'Référence'), render: (r) => <strong>{r.reference}</strong> },
      { label: L('العنوان', 'Intitulé'), render: (r, { lang }) => r[`title_${lang}`] },
      { label: L('التاريخ', 'Date'), render: (r) => r.deliberation_date },
      { label: L('الملف', 'Fichier'), render: (r) => pdf(r.file_url, 'PDF') },
    ],
    fields: [
      { name: 'reference', label: L('المرجع (D-2026-001)', 'Référence (D-2026-001)'), required: true },
      { name: 'council_session_id', label: L('الدورة', 'Session'), type: 'select' },
      { name: 'title_ar', label: L('العنوان (عربي)', 'Intitulé (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Intitulé (français)'), required: true },
      { name: 'deliberation_date', label: L('التاريخ', 'Date'), type: 'date', required: true },
      { name: 'file', label: L('ملف المقرر (PDF)', 'Fichier de la délibération (PDF)'), type: 'file', accept: 'application/pdf' },
    ],
  }} />
}

export function CommitteesAdmin() {
  return <CrudPage config={{
    title: L('اللجان', 'Commissions'),
    listUrl: '/admin/committees', adminUrl: '/admin/committees',
    loadOptions: async () => ({
      member_ids: await adminApi.get('/council-members').then((r) => r.data.data.map((m) => ({ value: m.id, label: [m.name_ar, m.name_fr] }))),
    }),
    columns: [
      { label: L('اللجنة', 'Commission'), render: (r, { lang }) => <strong>{r[`name_${lang}`]}</strong> },
      { label: L('عدد الأعضاء', 'Membres'), render: (r) => r.members_count },
    ],
    fields: [
      { name: 'name_ar', label: L('الاسم (عربي)', 'Nom (arabe)'), required: true },
      { name: 'name_fr', label: L('الاسم (فرنسي)', 'Nom (français)'), required: true },
      { name: 'description_ar', label: L('الوصف (عربي)', 'Description (arabe)'), type: 'textarea', rows: 3 },
      { name: 'description_fr', label: L('الوصف (فرنسي)', 'Description (français)'), type: 'textarea', rows: 3 },
      { name: 'member_ids', label: L('أعضاء اللجنة', 'Membres de la commission'), type: 'multiselect' },
    ],
  }} />
}

export function AlbumsAdmin() {
  return <CrudPage config={{
    title: L('ألبومات الصور', 'Albums photos'),
    listUrl: '/admin/gallery-albums', adminUrl: '/admin/gallery-albums',
    columns: [
      { label: L('الغلاف', 'Couverture'), render: (r) => img(r.cover_url) },
      { label: L('العنوان', 'Titre'), render: (r, { lang }) => <strong>{r[`title_${lang}`]}</strong> },
    ],
    fields: [
      { name: 'title_ar', label: L('العنوان (عربي)', 'Titre (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Titre (français)'), required: true },
      { name: 'cover', label: L('صورة الغلاف', 'Image de couverture'), type: 'file', accept: 'image/*' },
    ],
  }} />
}

export function GalleryAdmin() {
  return <CrudPage config={{
    title: L('الصور', 'Photos'),
    listUrl: '/admin/gallery-images', adminUrl: '/admin/gallery-images',
    loadOptions: async () => ({ gallery_album_id: await fetchOptions('/admin/gallery-albums', (a) => ({ value: a.id, label: [a.title_ar, a.title_fr] })) }),
    columns: [
      { label: L('الصورة', 'Photo'), render: (r) => img(r.image_url) },
      { label: L('الألبوم', 'Album'), render: (r, { lang }) => r.album?.[`title_${lang}`] ?? '—' },
      { label: L('التعليق', 'Légende'), render: (r, { lang }) => r[`caption_${lang}`] || '—' },
    ],
    fields: [
      { name: 'gallery_album_id', label: L('الألبوم', 'Album'), type: 'select', required: true },
      { name: 'image', label: L('الصورة', 'Image'), type: 'file', accept: 'image/*', requiredOnCreate: true },
      { name: 'caption_ar', label: L('التعليق (عربي)', 'Légende (arabe)') },
      { name: 'caption_fr', label: L('التعليق (فرنسي)', 'Légende (français)') },
      { name: 'display_order', label: L('الترتيب', 'Ordre'), type: 'number', min: 0, default: 0 },
    ],
  }} />
}

export function VideosAdmin() {
  return <CrudPage config={{
    title: L('الفيديوهات', 'Vidéos'),
    listUrl: '/admin/videos', adminUrl: '/admin/videos',
    columns: [
      { label: L('العنوان', 'Titre'), render: (r, { lang }) => <strong>{r[`title_${lang}`]}</strong> },
      { label: L('الرابط', 'Lien'), render: (r) => <a href={r.youtube_url} target="_blank" rel="noreferrer">YouTube</a> },
      { label: L('التاريخ', 'Date'), render: (r) => r.published_at ?? '—' },
    ],
    fields: [
      { name: 'title_ar', label: L('العنوان (عربي)', 'Titre (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Titre (français)'), required: true },
      { name: 'youtube_url', label: L('رابط YouTube', 'Lien YouTube'), type: 'url', required: true, full: true },
      { name: 'published_at', label: L('تاريخ النشر', 'Date de publication'), type: 'date' },
      { name: 'thumbnail', label: L('صورة مصغرة', 'Miniature'), type: 'file', accept: 'image/*' },
    ],
  }} />
}

export function PagesAdmin() {
  return <CrudPage config={{
    title: L('الصفحات', 'Pages'),
    listUrl: '/admin/pages', adminUrl: '/admin/pages',
    autoSlug: { from: 'title_fr', to: 'slug' },
    columns: [
      { label: L('العنوان', 'Titre'), render: (r, { lang }) => <strong>{r[`title_${lang}`]}</strong> },
      { label: L('الرابط', 'Slug'), render: (r) => <code>{r.slug}</code> },
    ],
    fields: [
      { name: 'title_ar', label: L('العنوان (عربي)', 'Titre (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Titre (français)'), required: true },
      { name: 'slug', label: L('الرابط (slug) — commune, conseil-competences, departements, gouvernance, observatoire أو /p/slug', 'Slug — commune, conseil-competences, departements, gouvernance, observatoire ou /p/slug'), required: true, full: true },
      { name: 'content_ar', label: L('المحتوى (عربي)', 'Contenu (arabe)'), type: 'textarea', rows: 8 },
      { name: 'content_fr', label: L('المحتوى (فرنسي)', 'Contenu (français)'), type: 'textarea', rows: 8 },
      { name: 'meta_description_ar', label: L('وصف SEO (عربي)', 'Description SEO (arabe)') },
      { name: 'meta_description_fr', label: L('وصف SEO (فرنسي)', 'Description SEO (français)') },
    ],
  }} />
}

export function DouarsAdmin() {
  return <CrudPage config={{
    title: L('الدواوير', 'Douars'),
    listUrl: '/admin/douars', adminUrl: '/admin/douars',
    columns: [
      { label: L('الدوار', 'Douar'), render: (r, { lang }) => <strong>{r[`name_${lang}`]}</strong> },
      { label: L('السكان', 'Population'), render: (r) => r.population ?? '—' },
    ],
    fields: [
      { name: 'name_ar', label: L('الاسم (عربي)', 'Nom (arabe)'), required: true },
      { name: 'name_fr', label: L('الاسم (فرنسي)', 'Nom (français)'), required: true },
      { name: 'population', label: L('عدد السكان', 'Population'), type: 'number', min: 0 },
      { name: 'display_order', label: L('الترتيب', 'Ordre'), type: 'number', min: 0, default: 0 },
    ],
  }} />
}

export function InstitutionsAdmin() {
  return <CrudPage config={{
    title: L('المؤسسات والمرافق', 'Institutions et équipements'),
    listUrl: '/admin/institutions', adminUrl: '/admin/institutions',
    columns: [
      { label: L('المؤسسة', 'Établissement'), render: (r, { lang }) => <strong>{r[`name_${lang}`]}</strong> },
      { label: L('النوع', 'Type'), render: (r, { lang }) => r[`type_${lang}`] || '—' },
    ],
    fields: [
      { name: 'name_ar', label: L('الاسم (عربي)', 'Nom (arabe)'), required: true },
      { name: 'name_fr', label: L('الاسم (فرنسي)', 'Nom (français)'), required: true },
      { name: 'type_ar', label: L('النوع (عربي)', 'Type (arabe)') },
      { name: 'type_fr', label: L('النوع (فرنسي)', 'Type (français)') },
      { name: 'display_order', label: L('الترتيب', 'Ordre'), type: 'number', min: 0, default: 0 },
    ],
  }} />
}
