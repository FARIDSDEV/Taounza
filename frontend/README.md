# Taounza — Frontend (React + Vite)

واجهة الموقع الرسمي لجماعة تاونزة. هذا الجزء الأول (Frontend scaffold + Home Page)
من المشروع الكامل الموصوف في الطلب الأصلي. الجزء الخاص بـ Laravel/MySQL لم يُبنَ بعد.

## التشغيل محلياً

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
سيفتح المشروع على http://localhost:5173

## ما تم إنجازه في هذه المرحلة (Phase 8–10 من الخطة)

- **Design system**: `src/styles/tokens.css` — ألوان، خطوط (Cairo/Inter)، مسافات، ظلال.
- **هوية بصرية**: أزرق مؤسساتي + أخضر (الحقول المدرّجة) + طوبي/صلصالي (الفخار والزليج المحلي)
  + عنصر توقيع "نجمة خطام" (`ZelligeMark.jsx`) يُستعمل كفاصل قبل كل عنوان قسم.
- **دعم لغتين**: `src/context/LanguageContext.jsx` — تبديل عربي (RTL) / فرنسي (LTR) فوري،
  يحفظ الاختيار في localStorage.
- **Header كامل**: TopBar (تاريخ هجري/ميلادي، شبكات التواصل، تبديل اللغة) + MainHeader (الشعار والعنوان)
  + Navbar مع Dropdown menus (المجلس الجماعي، وثائق الجماعة، خدمات عن بعد) + Search overlay.
- **Home Page كاملة** بكل الأقسام المطلوبة: Hero, Quick Access, Actualités (slider),
  كلمة الرئيس, المشاريع, المجلس, الوثائق, الإحصائيات, معرض الصور, الخريطة (React Leaflet), التواصل.
- **Routing**: `react-router-dom` مع صفحات placeholder لبقية الأقسام (`/commune`, `/conseil`, `/projets`...).
- **API layer جاهزة**: `src/services/api.js` (axios) — البيانات حالياً من `src/data/mockData.js`
  بنفس شكل استجابة الـ API المستقبلية؛ يكفي استبدال الاستدعاءات لاحقاً بدون تغيير الواجهات.

## الخطوة التالية

1. بناء الـ Backend (Laravel + MySQL): migrations, models, controllers, API resources.
2. ربط كل Component بـ endpoint الحقيقي عوض `mockData.js`.
3. استكمال الصفحات الداخلية (`/commune`, `/conseil`, `/projets`, `/documents`, `/marches-publics`,
   `/services/shakayat`, `/tracking`) بنفس مستوى Home.
4. لوحة تحكم Admin (`/admin`) — React منفصل أو داخل نفس المشروع بـ route محمي بـ Sanctum.

## بنية المجلدات

```
frontend/
  src/
    components/
      layout/   (TopBar, MainHeader, Navbar, Footer)
      home/     (كل أقسام الصفحة الرئيسية)
      ui/       (عناصر مشتركة، مثل ZelligeMark)
    context/    (LanguageContext)
    data/       (mockData — نفس شكل الـ API)
    pages/      (Home + باقي الصفحات لاحقاً)
    routes/     (AppRoutes)
    services/   (api.js — axios client)
    styles/     (tokens.css, global.css)
```

ملاحظة: الشعار الحالي في `public/assets/logo-placeholder.svg` هو الملف الذي تم رفعه كمرجع مؤقت —
استبدله بالشعار الرسمي لجماعة تاونزة عند توفره.


## PHASE 7 — Tableau de bord `/admin`

- `/admin/login` → connexion (token Sanctum en `sessionStorage`, déconnexion automatique si le token expire).
- Menu latéral filtré selon le rôle (`user.sections` renvoyé par l'API) ; les pages sont aussi protégées côté API.
- **Dashboard** : 6 compteurs + 3 graphiques (actualités par mois, projets par statut, réclamations par statut).
- **CRUD complets** : Actualités (brouillon/publié, image, catégorie), Projets, Documents (PDF), Membres du conseil, Utilisateurs.
- **Réclamations** : liste filtrable, changement de statut, réponses au citoyen.
- Menu « Bientôt » : Pages, Photos, Vidéos, Commissions, Sessions, Délibérations, Marchés, Paramètres (API pas encore développée).
- Le dashboard est chargé à la demande (code splitting) : les visiteurs du site public ne le téléchargent pas.
- Configurer `VITE_API_URL` (ex. `http://localhost:8000/api`) dans `.env`.

## Connexion à l'API (site public)

Toutes les pages publiques lisent maintenant l'API Laravel (`VITE_API_URL`, défaut `http://localhost:8000/api`) :

| Page / section | Endpoint |
|---|---|
| Accueil : actualités, projets, conseil, documents, galerie | `/news`, `/projects`, `/council-members`, `/documents`, `/gallery` |
| `/actualites`, `/actualites/:slug` | `/news`, `/news/{slug}` (pagination) |
| `/projets` | `/projects?status=&page=` |
| `/documents` | `/documents?category=&q=&page=` (recherche avec délai) |
| `/conseil` | `/council-members`, `/sessions`, `/deliberations` |
| `/marches-publics` | `/contracts` |
| `/services/shakayat`, formulaire de contact | `POST /complaints` (numéro de suivi généré par le serveur) |
| `/tracking` | `/complaints/track/{numero}` |
| `/search?q=` | `/search?q=` |

Restent **statiques** (pas d'API pour l'instant) : page `/commune` (présentation, douars, institutions), compétences du conseil,
chiffres de l'accueil, liens d'accès rapide. Les erreurs réseau affichent un message avec bouton « Réessayer ».
Les images absentes ou cassées retombent sur le dégradé de la charte.
Le message du formulaire de contact arrive dans la boîte « Réclamations » du dashboard (type « Autre »).

## Contenu entièrement dynamique
Depuis le dashboard : Pages, Douars, Établissements, Paramètres (contacts, réseaux sociaux, mot du président, chiffres, carte),
Marchés publics, Sessions, Délibérations, Commissions, Photos/Albums, Vidéos.
- `/commune` : texte = page `commune`, chiffres/carte = Paramètres, douars et établissements = leurs sections.
- `/conseil` → « Compétences » = page `conseil-competences` (une compétence par ligne).
- `/departements`, `/gouvernance`, `/observatoire` = pages du même slug ; toute autre page est visible sur `/p/<slug>`.
- `/galerie` (albums) et `/videos` (YouTube, intégration sans cookies).
- Pied de page, barre du haut, chiffres et mot du président lisent les Paramètres.

## PHASE 21 — SEO côté React
`useSeo()` met à jour titre, description, canonical, Open Graph, Twitter Card, `robots` et JSON-LD (GovernmentOrganization, NewsArticle)
selon la page ET la langue. Pages privées/inexistantes : `noindex`. Page 404 dédiée.
Polices (Cairo, Inter) et Leaflet embarqués : aucune requête vers un CDN.
Production : `.env.production` fixe `VITE_API_URL=/api` (site et API sur le même domaine).
Node ≥ 20.19 (Vite 8). `npm audit` : 0 vulnérabilité (react-router-dom 7, vite 8).

Test de fumée : `npm run test:smoke` rend les 18 routes dans jsdom avec une API simulée et vérifie affichage, balises SEO, noindex, JSON-LD
et que les URL `javascript:` des paramètres ne sont jamais affichées.

## Charte visuelle blanc + orange (référence : EST Béni Mellal)
Tout est piloté par les variables de `src/styles/tokens.css` :
`--orange #F5A623`, `--orange-2`, `--orange-hover`, `--orange-light #FFF3DF`, `--gray-light`, `--gray-text`, `--black`, et pour le pied de page `--footer-bg #101F50` / `--footer-bg-2 #0D1B45`.
- `--on-orange` (texte des boutons, blanc) et `--orange-text` (liens orange) : l'orange #F5A623 sur blanc offre un contraste faible (~2:1) ;
  pour un rendu plus lisible (WCAG AA), mettre `--on-orange: #101F50` et `--orange-text: #B26A00`. Un seul endroit à changer.
- En-tête blanc **sticky** : logo compact (apparaît au défilement), menu centré, recherche + bouton « Réclamation » ; lien actif souligné en orange.
- Fond géométrique marocain très discret (`src/assets/zellige-pattern.svg`) ; sections qui apparaissent en fondu (`hooks/useReveal`, désactivé si « réduire les animations »).
- Boutons : `btn--primary` (orange), `btn--secondary` (blanc/orange). Cartes : `.card` (ombre douce, survol : élévation + bordure orange), icônes animées au survol.
- Pied de page bleu marine en 4 colonnes (présentation + logo, liens rapides, services et informations, coordonnées + réseaux), séparateur discret, année dynamique.
  Les réseaux (Facebook, YouTube, Instagram, LinkedIn, X) et les coordonnées viennent des **Paramètres** du dashboard : rien n'est affiché tant que ce n'est pas renseigné.
- Liens du menu/pied de page : `/conseil?tab=deliberations`, `/documents?category=budget`, etc. « Associations » pointe vers `/p/associations` : créer une page avec ce slug dans Pages.
- Aucun style inline (sauf les largeurs dynamiques des barres de progression). Vérifié dans Chromium (1920 → 390 px, arabe et français) : aucun débordement horizontal.
