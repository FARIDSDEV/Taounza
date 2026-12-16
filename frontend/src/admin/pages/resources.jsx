import { adminApi } from '../adminApi.js'
import CrudPage from '../components/CrudPage.jsx'

// One config per dashboard section; CrudPage does the rest.
const badge = (kind, text) => <span className={`adm-badge adm-badge--${kind}`}>{text}</span>
const STATUS_KIND = { planned: 'gray', ongoing: 'clay', done: 'green', stopped: 'red', draft: 'gray', published: 'green' }

// Static label pairs for <select> options (resolved lazily so they follow the language).
const L = (ar, fr) => [ar, fr]

const img = (url) => (url ? <img className="adm-thumb" src={url} alt="" /> : <span className="adm-muted">—</span>)

export function NewsAdmin() {
  return <CrudPage config={{
    title: L('الأخبار', 'Actualités'),
    listUrl: '/admin/news', adminUrl: '/admin/news',
    autoSlug: { from: 'title_fr', to: 'slug' },
    loadOne: (row) => adminApi.get(`/admin/news/${row.id}`).then((r) => r.data.data),
    toForm: (n) => ({ title_ar: n.title_ar, title_fr: n.title_fr, slug: n.slug, content_ar: n.content_ar, content_fr: n.content_fr,
      category_id: n.category?.id ?? '', published_at: n.published_at ?? '', status: n.status ?? 'published', featured: !!n.featured }),
    loadOptions: async () => {
      const r = await adminApi.get('/categories')
      return { category_id: r.data.data.map((c) => ({ value: c.id, label: [c.name_ar, c.name_fr] })) }
    },
    columns: [
      { label: L('الصورة', 'Image'), render: (r) => img(r.image) },
      { label: L('العنوان', 'Titre'), render: (r, { lang }) => <strong>{r[`title_${lang}`]}</strong> },
      { label: L('الصنف', 'Catégorie'), render: (r, { lang }) => r.category?.[`name_${lang}`] ?? '—' },
      { label: L('الحالة', 'Statut'), render: (r, { t }) => badge(STATUS_KIND[r.status] || 'gray', t(`st_${r.status}`)) },
      { label: L('النشر', 'Publication'), render: (r) => r.published_at ?? '—' },
      { label: L('مميز', 'À la une'), render: (r) => (r.featured ? '★' : '') },
    ],
    fields: [
      { name: 'title_ar', label: L('العنوان (عربي)', 'Titre (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Titre (français)'), required: true },
      { name: 'slug', label: L('الرابط (slug)', 'Slug (URL)'), required: true },
      { name: 'category_id', label: L('الصنف', 'Catégorie'), type: 'select' },
      { name: 'published_at', label: L('تاريخ النشر', 'Date de publication'), type: 'date' },
      { name: 'status', label: L('الحالة', 'Statut'), type: 'select', required: true, default: 'published',
        options: [{ value: 'draft', label: L('مسودة', 'Brouillon') }, { value: 'published', label: L('منشور', 'Publié') }] },
      { name: 'featured', label: L('خبر مميز', 'À la une'), type: 'checkbox' },
      { name: 'image', label: L('الصورة', 'Image'), type: 'file', accept: 'image/*' },
      { name: 'content_ar', label: L('المحتوى (عربي)', 'Contenu (arabe)'), type: 'textarea', required: true, rows: 7 },
      { name: 'content_fr', label: L('المحتوى (فرنسي)', 'Contenu (français)'), type: 'textarea', required: true, rows: 7 },
    ],
  }} />
}

export function ProjectsAdmin() {
  return <CrudPage config={{
    title: L('المشاريع', 'Projets'),
    listUrl: '/projects', adminUrl: '/admin/projects',
    toForm: (p) => ({ name_ar: p.name_ar, name_fr: p.name_fr, description_ar: p.description_ar ?? '', description_fr: p.description_fr ?? '',
      location: p.location ?? '', budget: p.budget ?? '', start_date: p.start_date ?? '', end_date: p.end_date ?? '',
      progress: p.progress ?? 0, status: p.status ?? 'planned' }),
    columns: [
      { label: L('الصورة', 'Image'), render: (r) => img(r.image) },
      { label: L('المشروع', 'Projet'), render: (r, { lang }) => <strong>{r[`name_${lang}`]}</strong> },
      { label: L('الحالة', 'Statut'), render: (r, { t }) => badge(STATUS_KIND[r.status], t(`st_${r.status}`)) },
      { label: L('التقدم', 'Avancement'), render: (r) => (
        <div className="adm-progress"><div style={{ width: `${r.progress}%` }} /><span>{r.progress}%</span></div>) },
      { label: L('الميزانية', 'Budget'), render: (r) => (r.budget ? `${Number(r.budget).toLocaleString()} DH` : '—') },
    ],
    fields: [
      { name: 'name_ar', label: L('الاسم (عربي)', 'Nom (arabe)'), required: true },
      { name: 'name_fr', label: L('الاسم (فرنسي)', 'Nom (français)'), required: true },
      { name: 'location', label: L('الموقع', 'Lieu') },
      { name: 'budget', label: L('الميزانية (DH)', 'Budget (DH)'), type: 'number', min: 0 },
      { name: 'start_date', label: L('تاريخ البداية', 'Début'), type: 'date' },
      { name: 'end_date', label: L('تاريخ النهاية', 'Fin'), type: 'date' },
      { name: 'progress', label: L('التقدم (%)', 'Avancement (%)'), type: 'number', min: 0, max: 100, required: true, default: 0 },
      { name: 'status', label: L('الحالة', 'Statut'), type: 'select', required: true, default: 'planned',
        options: [{ value: 'planned', label: L('مخطط', 'Planifié') }, { value: 'ongoing', label: L('قيد الإنجاز', 'En cours') },
          { value: 'done', label: L('منجز', 'Achevé') }, { value: 'stopped', label: L('متوقف', 'Arrêté') }] },
      { name: 'image', label: L('الصورة', 'Image'), type: 'file', accept: 'image/*' },
      { name: 'description_ar', label: L('الوصف (عربي)', 'Description (arabe)'), type: 'textarea' },
      { name: 'description_fr', label: L('الوصف (فرنسي)', 'Description (français)'), type: 'textarea' },
    ],
  }} />
}

const DOC_CATS = [['budget', 'الميزانية', 'Budget'], ['pv', 'المحاضر', 'Procès-verbaux'], ['reglement', 'القوانين', 'Règlements'],
  ['rapport', 'التقارير', 'Rapports'], ['decision', 'المقررات', 'Décisions'], ['marche', 'الصفقات', 'Marchés'],
  ['administratif', 'وثائق إدارية', 'Documents administratifs'], ['autre', 'أخرى', 'Autre']]

export function DocumentsAdmin() {
  return <CrudPage config={{
    title: L('الوثائق', 'Documents'),
    listUrl: '/documents', adminUrl: '/admin/documents', canEdit: false,
    columns: [
      { label: L('العنوان', 'Titre'), render: (r, { lang }) => <strong>{r[`title_${lang}`]}</strong> },
      { label: L('الصنف', 'Catégorie'), render: (r, { lang }) => { const c = DOC_CATS.find((x) => x[0] === r.category); return c ? c[lang === 'ar' ? 1 : 2] : r.category } },
      { label: L('اللغة', 'Langue'), render: (r) => r.language },
      { label: L('التاريخ', 'Date'), render: (r) => r.published_at ?? '—' },
      { label: L('الملف', 'Fichier'), render: (r, { t }) => <a href={r.file_url} target="_blank" rel="noreferrer">{t('download')}</a> },
    ],
    fields: [
      { name: 'title_ar', label: L('العنوان (عربي)', 'Titre (arabe)'), required: true },
      { name: 'title_fr', label: L('العنوان (فرنسي)', 'Titre (français)'), required: true },
      { name: 'category', label: L('الصنف', 'Catégorie'), type: 'select', required: true, default: 'pv', options: DOC_CATS.map(([v, a, f]) => ({ value: v, label: [a, f] })) },
      { name: 'language', label: L('اللغة', 'Langue'), type: 'select', required: true, default: 'both',
        options: [{ value: 'ar', label: L('عربي', 'Arabe') }, { value: 'fr', label: L('فرنسي', 'Français') }, { value: 'both', label: L('كلاهما', 'Les deux') }] },
      { name: 'published_at', label: L('تاريخ النشر', 'Date de publication'), type: 'date' },
      { name: 'file', label: L('ملف PDF (10MB كحد أقصى)', 'Fichier PDF (10 Mo max)'), type: 'file', accept: 'application/pdf', required: true },
      { name: 'description_ar', label: L('الوصف (عربي)', 'Description (arabe)'), type: 'textarea', rows: 3 },
      { name: 'description_fr', label: L('الوصف (فرنسي)', 'Description (français)'), type: 'textarea', rows: 3 },
    ],
  }} />
}

export function CouncilAdmin() {
  return <CrudPage config={{
    title: L('أعضاء المجلس', 'Membres du conseil'),
    listUrl: '/council-members', adminUrl: '/admin/council-members',
    toForm: (m) => ({ name_ar: m.name_ar, name_fr: m.name_fr, position_ar: m.position_ar, position_fr: m.position_fr,
      bio_ar: m.bio_ar ?? '', bio_fr: m.bio_fr ?? '', display_order: m.display_order ?? 0, is_president: !!m.is_president }),
    columns: [
      { label: L('الصورة', 'Photo'), render: (r) => img(r.photo) },
      { label: L('الاسم', 'Nom'), render: (r, { lang }) => <strong>{r[`name_${lang}`]}</strong> },
      { label: L('الصفة', 'Fonction'), render: (r, { lang }) => r[`position_${lang}`] },
      { label: L('الرئيس', 'Président'), render: (r) => (r.is_president ? '★' : '') },
    ],
    fields: [
      { name: 'name_ar', label: L('الاسم (عربي)', 'Nom (arabe)'), required: true },
      { name: 'name_fr', label: L('الاسم (فرنسي)', 'Nom (français)'), required: true },
      { name: 'position_ar', label: L('الصفة (عربي)', 'Fonction (arabe)'), required: true },
      { name: 'position_fr', label: L('الصفة (فرنسي)', 'Fonction (français)'), required: true },
      { name: 'display_order', label: L('ترتيب العرض', 'Ordre d’affichage'), type: 'number', min: 0, default: 0 },
      { name: 'is_president', label: L('رئيس المجلس', 'Président du conseil'), type: 'checkbox' },
      { name: 'photo', label: L('الصورة', 'Photo'), type: 'file', accept: 'image/*' },
      { name: 'bio_ar', label: L('نبذة (عربي)', 'Bio (arabe)'), type: 'textarea', rows: 3 },
      { name: 'bio_fr', label: L('نبذة (فرنسي)', 'Bio (français)'), type: 'textarea', rows: 3 },
    ],
  }} />
}

export function UsersAdmin() {
  return <CrudPage config={{
    title: L('المستخدمون', 'Utilisateurs'),
    listUrl: '/admin/users', adminUrl: '/admin/users',
    toForm: (u) => ({ name: u.name, email: u.email, password: '', role: u.role, is_active: !!u.is_active }),
    columns: [
      { label: L('الاسم', 'Nom'), render: (r) => <strong>{r.name}</strong> },
      { label: L('البريد', 'E-mail'), render: (r) => r.email },
      { label: L('الدور', 'Rôle'), render: (r, { t }) => t(`role_${r.role}`) },
      { label: L('الحالة', 'Statut'), render: (r) => badge(r.is_active ? 'green' : 'red', r.is_active ? '●' : '○') },
    ],
    fields: [
      { name: 'name', label: L('الاسم', 'Nom'), required: true },
      { name: 'email', label: L('البريد الإلكتروني', 'E-mail'), type: 'email', required: true },
      { name: 'password', label: L('كلمة المرور (8 أحرف: كبير/صغير/رقم)', 'Mot de passe (8 car. : maj/min/chiffre)'), type: 'password', requiredOnCreate: true },
      { name: 'role', label: L('الدور', 'Rôle'), type: 'select', required: true, default: 'editor',
        options: [{ value: 'super_admin', label: L('مشرف عام', 'Super Admin') }, { value: 'admin', label: L('مسؤول', 'Admin') },
          { value: 'editor', label: L('محرر', 'Éditeur') }, { value: 'agent', label: L('موظف الشكايات', 'Agent') }] },
      { name: 'is_active', label: L('الحساب نشط', 'Compte actif'), type: 'checkbox', default: true },
    ],
  }} />
}
