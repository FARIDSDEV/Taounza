import { useLanguage } from '../context/LanguageContext.jsx'

// [arabic, french] pairs for every dashboard label.
const D = {
  login: ['تسجيل الدخول', 'Connexion'], loginSub: ['فضاء الإدارة — جماعة تاونزة', 'Espace d’administration — Commune de Taounza'],
  email: ['البريد الإلكتروني', 'E-mail'], password: ['كلمة المرور', 'Mot de passe'], signIn: ['دخول', 'Se connecter'], signingIn: ['جارٍ الدخول...', 'Connexion...'],
  dashboard: ['لوحة التحكم', 'Tableau de bord'], content: ['المحتوى', 'Contenu'], council: ['المجلس', 'Conseil'],
  news: ['الأخبار', 'Actualités'], pages: ['الصفحات', 'Pages'], projects: ['المشاريع', 'Projets'], documents: ['الوثائق', 'Documents'],
  gallery: ['الصور', 'Photos'], videos: ['الفيديوهات', 'Vidéos'], members: ['الأعضاء', 'Membres'], committees: ['اللجان', 'Commissions'],
  sessions: ['الدورات', 'Sessions'], deliberations: ['المقررات', 'Délibérations'], contracts: ['الصفقات', 'Marchés publics'],
  complaints: ['الشكايات', 'Réclamations'], users: ['المستخدمون', 'Utilisateurs'], settings: ['الإعدادات', 'Paramètres'],
  albums: ['الألبومات', 'Albums'], douars: ['الدواوير', 'Douars'], institutions: ['المؤسسات', 'Établissements'], saved: ['تم الحفظ', 'Enregistré'],
  viewSite: ['عرض الموقع', 'Voir le site'], logout: ['تسجيل الخروج', 'Déconnexion'],
  comingSoon: ['قريباً', 'Bientôt'], comingSoonText: ['هذا القسم قيد الإنجاز: واجهة API الخاصة به لم تُبنَ بعد.', 'Cette section arrive bientôt : son API n’est pas encore développée.'],
  forbidden: ['ليست لديك صلاحية الولوج إلى هذا القسم.', 'Vous n’avez pas accès à cette section.'],
  add: ['إضافة', 'Ajouter'], edit: ['تعديل', 'Modifier'], delete: ['حذف', 'Supprimer'], save: ['حفظ', 'Enregistrer'], cancel: ['إلغاء', 'Annuler'],
  actions: ['إجراءات', 'Actions'], confirmDelete: ['هل أنت متأكد من الحذف؟ لا يمكن التراجع.', 'Confirmer la suppression ? Action irréversible.'],
  loading: ['جارٍ التحميل...', 'Chargement...'], empty: ['لا توجد بيانات.', 'Aucune donnée.'], prev: ['السابق', 'Précédent'], next: ['التالي', 'Suivant'],
  page: ['صفحة', 'Page'], keepFile: ['اتركه فارغاً للإبقاء على الملف الحالي', 'Laisser vide pour conserver le fichier actuel'],
  download: ['تحميل', 'Télécharger'], all: ['الكل', 'Tous'], search: ['بحث...', 'Rechercher...'],
  cNews: ['عدد الأخبار', 'Actualités'], cProjects: ['عدد المشاريع', 'Projets'], cDocuments: ['عدد الوثائق', 'Documents'],
  cContracts: ['عدد الصفقات', 'Marchés'], cComplaints: ['عدد الشكايات', 'Réclamations'], cCouncil: ['أعضاء المجلس', 'Membres du conseil'],
  chNews: ['الأخبار حسب الأشهر', 'Actualités par mois'], chProjects: ['المشاريع حسب الحالة', 'Projets par statut'], chComplaints: ['الشكايات حسب الحالة', 'Réclamations par statut'],
  welcome: ['مرحباً', 'Bienvenue'],
  st_planned: ['مخطط', 'Planifié'], st_ongoing: ['قيد الإنجاز', 'En cours'], st_done: ['منجز', 'Achevé'], st_stopped: ['متوقف', 'Arrêté'],
  st_new: ['جديدة', 'Nouvelle'], st_processing: ['قيد المعالجة', 'En traitement'], st_processed: ['تمت المعالجة', 'Traitée'], st_rejected: ['مرفوضة', 'Rejetée'],
  st_draft: ['مسودة', 'Brouillon'], st_published: ['منشور', 'Publié'],
  role_super_admin: ['مشرف عام', 'Super Admin'], role_admin: ['مسؤول', 'Admin'], role_editor: ['محرر', 'Éditeur'], role_agent: ['موظف الشكايات', 'Agent'],
  status: ['الحالة', 'Statut'], from: ['من', 'De'], subject: ['الموضوع', 'Objet'], type: ['النوع', 'Type'], date: ['التاريخ', 'Date'],
  message: ['الرسالة', 'Message'], phone: ['الهاتف', 'Téléphone'], attachment: ['المرفق', 'Pièce jointe'], reply: ['رد', 'Répondre'],
  replies: ['الردود', 'Réponses'], sendReply: ['إرسال الرد', 'Envoyer la réponse'], replyPlaceholder: ['اكتب ردك على المواطن...', 'Votre réponse au citoyen...'],
  changeStatus: ['تغيير الحالة', 'Changer le statut'], tracking: ['رقم التتبع', 'N° de suivi'], close: ['إغلاق', 'Fermer'],
}

export function useAdminT() {
  const { lang } = useLanguage()
  const i = lang === 'ar' ? 0 : 1
  return {
    lang,
    t: (key) => D[key]?.[i] ?? key,
    pick: (pair) => (Array.isArray(pair) ? pair[i] : pair),
    loc: (obj, base) => obj?.[`${base}_${lang}`] ?? '',
  }
}
