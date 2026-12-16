// Content that has no API (yet): kept static on purpose.
//  - quickAccess / stats / communeInfo / douars / institutions / competences: editorial content of the commune
//    (to move into the `pages` + `settings` tables when the dashboard gets those sections).
//  - documentCategories mirrors the backend `documents.category` codes.

export const quickAccess = [
  { id: 1, label_ar: 'الشكايات والاقتراحات', label_fr: 'Réclamations & suggestions', href: '/services/shakayat' },
  { id: 2, label_ar: 'طلب المعلومات', label_fr: 'Demande d’information', href: '/services/info' },
  { id: 3, label_ar: 'وثائق ومطبوعات', label_fr: 'Documents & formulaires', href: '/documents' },
  { id: 4, label_ar: 'الصفقات العمومية', label_fr: 'Marchés publics', href: '/marches-publics' },
  { id: 5, label_ar: 'تتبع الشكاية', label_fr: 'Suivi de réclamation', href: '/tracking' },
  { id: 6, label_ar: 'الخريطة التفاعلية', label_fr: 'Carte interactive', href: '/commune#map' },
]

export const stats = [
  { id: 1, value: '18', label_ar: 'دوار', label_fr: 'Douars' },
  { id: 2, value: '12.400', label_ar: 'نسمة', label_fr: 'Habitants' },
  { id: 3, value: '96 كم²', label_ar: 'المساحة', label_fr: 'Superficie' },
  { id: 4, value: '6', label_ar: 'مؤسسات تعليمية', label_fr: 'Établissements scolaires' },
]

export const communeCenter = { lat: 32.42, lng: -6.35 } // approx. Béni Mellal-Khénifra region, placeholder

// ---------------------------------------------------------------------------
// Extended mock data for the interior pages (/commune, /conseil, /projets,
// /documents, /marches-publics, /services/shakayat, /tracking, /search).
// Same shape the future Laravel API resources should return.
// ---------------------------------------------------------------------------

export const communeInfo = {
  area_km2: 96,
  population: 12400,
  douarsCount: 18,
  institutionsCount: 6,
  altitude_m: 850,
  province_ar: 'إقليم بني ملال',
  province_fr: 'Province de Béni Mellal',
  region_ar: 'جهة بني ملال خنيفرة',
  region_fr: 'Région Béni Mellal-Khénifra',
  about_ar: 'تقع جماعة تاونزة بإقليم بني ملال، وتتميز بطابعها الفلاحي والجبلي، حيث تعتمد ساكنتها أساسا على زراعة الزيتون وتربية الماشية. تعرف الجماعة في السنوات الأخيرة دينامية تنموية من خلال مشاريع البنية التحتية والتجهيزات الاجتماعية.',
  about_fr: "La commune de Taounza, relevant de la province de Béni Mellal, se caractérise par son cachet agricole et montagneux. La population vit principalement de l'oléiculture et de l'élevage. La commune connaît ces dernières années une dynamique de développement à travers des projets d'infrastructure et d'équipements sociaux.",
}

export const douars = [
  { id: 1, name_ar: 'دوار أولاد يعيش', name_fr: 'Douar Ouled Yaich', population: 1200 },
  { id: 2, name_ar: 'دوار البور', name_fr: 'Douar El Bour', population: 950 },
  { id: 3, name_ar: 'دوار الغابة', name_fr: 'Douar El Ghaba', population: 780 },
  { id: 4, name_ar: 'دوار أيت بويحيى', name_fr: 'Douar Ait Bouyahya', population: 1100 },
  { id: 5, name_ar: 'دوار الزاوية', name_fr: 'Douar Ezzawia', population: 690 },
  { id: 6, name_ar: 'دوار تاسريرت', name_fr: 'Douar Tasrirt', population: 860 },
]

export const institutions = [
  { id: 1, name_ar: 'المدرسة الجماعاتية تاونزة', name_fr: 'Groupe scolaire Taounza', type_ar: 'تعليم', type_fr: 'Éducation' },
  { id: 2, name_ar: 'المستوصف الجماعي', name_fr: 'Dispensaire communal', type_ar: 'صحة', type_fr: 'Santé' },
  { id: 3, name_ar: 'دار الشباب', name_fr: 'Maison des jeunes', type_ar: 'ثقافة وشباب', type_fr: 'Jeunesse & culture' },
  { id: 4, name_ar: 'السوق الأسبوعي', name_fr: 'Souk hebdomadaire', type_ar: 'اقتصاد', type_fr: 'Économie' },
]

export const councilCompetences_ar = [
  'دراسة والمصادقة على الميزانية والحساب الإداري للجماعة',
  'إعداد برامج التنمية المحلية وتتبع تنفيذها',
  'تدبير الأملاك الجماعية والمرافق العمومية المحلية',
  'اتخاذ القرارات المتعلقة بالتعمير وإعداد التراب',
  'الموافقة على اتفاقيات الشراكة والتعاون اللامركزي',
]

export const councilCompetences_fr = [
  "Étude et approbation du budget et du compte administratif de la commune",
  "Élaboration des programmes de développement local et suivi de leur exécution",
  "Gestion du patrimoine communal et des équipements publics locaux",
  "Décisions relatives à l'urbanisme et à l'aménagement du territoire",
  "Approbation des conventions de partenariat et de coopération décentralisée",
]

export const documentCategories = [
  { id: 'all', label_ar: 'الكل', label_fr: 'Tous' },
  { id: 'budget', label_ar: 'الميزانية', label_fr: 'Budget' },
  { id: 'pv', label_ar: 'المحاضر', label_fr: 'Procès-verbaux' },
  { id: 'reglement', label_ar: 'القوانين', label_fr: 'Règlements' },
  { id: 'rapport', label_ar: 'التقارير', label_fr: 'Rapports' },
  { id: 'decision', label_ar: 'المقررات', label_fr: 'Décisions' },
  { id: 'marche', label_ar: 'الصفقات', label_fr: 'Marchés' },
  { id: 'administratif', label_ar: 'وثائق إدارية', label_fr: 'Documents administratifs' },
  { id: 'autre', label_ar: 'أخرى', label_fr: 'Autre' },
]

export const complaintTypes_ar = ['شكاية', 'اقتراح', 'طلب معلومات', 'أخرى']

export const complaintTypes_fr = ['Réclamation', 'Suggestion', "Demande d'information", 'Autre']
