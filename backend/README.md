# Taounza — Backend (Laravel 11 + MySQL)

API REST du site officiel de la commune de Taounza.

## Installation (sur votre machine)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```
Créer la base MySQL :
```sql
CREATE DATABASE taounza CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Renseigner `DB_USERNAME` / `DB_PASSWORD` dans `.env`, puis :
```bash
php artisan migrate --seed
php artisan storage:link
php artisan serve        # http://localhost:8000
```
Test : http://localhost:8000/api/news · /api/projects · /api/council-members
Comptes démo (environnement `local` uniquement, mot de passe `Password123`) :
`superadmin@`, `admin@`, `editor@`, `agent@` + `taounza.ma`.

## Réalisé (PHASES 3 → 5)

- **Base MySQL** : migrations pour users(+role), categories, news, committees, council_members,
  committee_members, council_sessions, deliberations, projects, documents, public_contracts,
  complaints, complaint_replies, gallery_albums, gallery_images, videos, pages, settings,
  social_links, notifications.
  (`council_sessions` et non `sessions` : ce nom est déjà pris par la table de sessions de Laravel.)
- **Modèles Eloquent** avec relations.
- **API** : Resources, Form Requests (validation PDF/images, jamais d'exécutables), Controllers, Seeders de démo.
- **Rate limiting** sur POST /api/complaints et le suivi (10 req/min).

## Endpoints publics
GET /api/news, /api/news/{slug}, /api/projects, /api/documents?category=&q=,
/api/council-members, /api/sessions, /api/deliberations, /api/contracts?status=
POST /api/complaints · GET /api/complaints/track/{tracking_number}

## Endpoints admin (/api/admin/...)
CRUD news, projects, council-members ; POST/DELETE documents.

## PHASE 6 — Authentification & autorisations (Sanctum)

**Login** : `POST /api/admin/login` `{email, password}` → `{token, user}` (limité à 5 essais/min).
Ensuite : en-tête `Authorization: Bearer <token>` sur toutes les routes `/api/admin/*`.
Le token expire après 8 h ; `POST /api/admin/logout` le révoque ; `GET /api/admin/me` renvoie l'utilisateur et ses `sections`.

```bash
curl -X POST localhost:8000/api/admin/login -H "Accept: application/json" \
  -d "email=editor@taounza.ma" -d "password=Password123"
curl localhost:8000/api/admin/news -H "Authorization: Bearer <token>" -H "Accept: application/json"
```

| Rôle | Actualités / Projets / Documents | Conseil | Réclamations | Utilisateurs |
|---|---|---|---|---|
| Super Admin | ✅ | ✅ | ✅ | ✅ |
| Admin | ✅ | ✅ | ✅ | ❌ |
| Editor | ✅ | ❌ | ❌ | ❌ |
| Agent | ❌ | ❌ | ✅ | ❌ |

La matrice est définie à un seul endroit : `User::ROLE_SECTIONS`. Les Policies (`app/Policies`) s'appuient dessus ;
les Form Requests appellent les Policies ; `role:super_admin` protège en plus la gestion des utilisateurs.

Autres protections : mot de passe haché (bcrypt), message d'erreur identique pour tout échec de login
(+ hash factice pour éviter de révéler si un email existe), compte désactivé = tokens révoqués immédiatement,
changement de rôle / mot de passe = tokens révoqués, impossible de se supprimer ou de se rétrograder soi-même,
réponses toujours en JSON (401/403/422), mots de passe ≥ 8 caractères avec majuscule/minuscule/chiffre.

Nouveaux endpoints : `GET /api/admin/news` (brouillons inclus), `GET/PATCH/POST /api/admin/complaints...`
(liste, statut, réponses), `GET/POST/PUT/DELETE /api/admin/users`.

**Production** : les comptes démo ne sont PAS créés. Créer le premier Super Admin :
```bash
php artisan tinker
>>> App\Models\User::create(['name'=>'...','email'=>'...','password'=>'MotDePasseFort1','role'=>'super_admin']);
```

## Non vérifié
Le code a été contrôlé syntaxiquement (`php -l`), mais `migrate --seed` n'a pas pu être exécuté
(Packagist inaccessible dans mon environnement) ; les tests automatisés viendront en PHASE 23. Si une erreur apparaît au premier lancement, envoyez-la-moi.

## PHASE 7 — Endpoints ajoutés pour le dashboard
`GET /api/admin/stats` (compteurs + graphiques, filtrés par rôle) · `GET /api/categories` (public).

## Connexion du site public
Ajouts : `GET /api/search?q=` (actualités, projets, documents, marchés, délibérations ; 30 req/min),
`GET /api/gallery?limit=` et `excerpt_ar/excerpt_fr` dans les listes d'actualités.
Les documents/images du seeder pointent vers des fichiers factices (`documents/placeholder.pdf`, `gallery/placeholder.jpg`) :
envoyez de vrais fichiers depuis le dashboard.

## PHASE 8 — Sections dynamiques restantes
Nouveau contrôleur générique `Api/Admin/CrudController` (rôle vérifié par section, upload + suppression des anciens fichiers,
`publicIndex()` en lecture publique). Sections : contracts, sessions, deliberations, committees (+ membres), gallery-albums,
gallery-images, videos, pages, douars, institutions → `GET/POST/PUT/DELETE /api/admin/<section>`.
`GET/PUT /api/admin/settings` (Super Admin) : contacts, réseaux sociaux, mot du président, chiffres clés, position de la carte.
Public : `/api/pages/{slug}`, `/api/settings`, `/api/douars`, `/api/institutions`, `/api/committees`, `/api/videos`, `/api/gallery/albums`.

Base déjà installée ? `php artisan migrate` puis `php artisan db:seed --class=SiteContentSeeder`.

## PHASES 21–22 — SEO & sécurité

**Mise en production (même domaine pour le site et l'API)** : `sh deploy/build-frontend.sh` construit React, copie les assets dans `public/`
et place `index.html` dans `resources/spa/`. Laravel sert alors le site : pour chaque URL il injecte `<title>`, description, canonical,
Open Graph, Twitter Card et JSON-LD (les robots de Facebook/WhatsApp/X n'exécutent pas JavaScript), et renvoie un vrai **404** pour les pages inconnues.
`/sitemap.xml` (accueil, pages, actualités publiées ; cache 1 h) et `/robots.txt` sont générés dynamiquement.
En développement (Vite sur :5173) les balises sont mises à jour côté navigateur par `useSeo`.

**Sécurité**
- En-têtes sur toutes les réponses : `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP ; HSTS en HTTPS/production ;
  `Cache-Control: no-store` sur `/api/admin/*`.
- **CSP** sur le HTML : scripts `'self'` uniquement (pas de script inline, pas d'eval), images `self` + tuiles OpenStreetMap, iframes YouTube sans cookies seulement.
  Polices et Leaflet sont désormais servis localement (aucun CDN). Mettre `CSP_REPORT_ONLY=true` au premier déploiement.
- **Envois de fichiers** : contenu inspecté (pas seulement l'extension) — PDF sans JavaScript/fichiers embarqués/lancement, images JPG/PNG/WebP décodables
  et limitées à 40 mégapixels ; images ré-encodées (EXIF/GPS et charges cachées supprimés, 2000 px max) ; noms aléatoires ; pas de SVG.
  Les pièces jointes des réclamations sont **privées** (`storage/app/private`), téléchargées uniquement par le personnel authentifié.
- Anti-spam : champ « honeypot » sur les formulaires publics + limites de débit (API 120/min, login 5/min, réclamations 10/min).
- Liens des paramètres / vidéos limités à `http(s)` (pas de `javascript:`).
- `deploy/` : exemple nginx (pas d'exécution de scripts dans `/storage`), `.env.production.example`, `SECURITY-CHECKLIST.md`.

**Tests sans Laravel** : `php tests/standalone/run.php` (27 vérifications : PDF piégés, polyglottes, bombes d'images, EXIF, échappement SEO).
Limite connue : le filtre PDF est « meilleur effort » (contenu compressé non visible) — ajouter ClamAV en production.

## Corrections de contenu par défaut (refonte design)
Le seeder n'invente plus de coordonnées : téléphone, e-mail et position GPS ne sont plus pré-remplis (à saisir dans Paramètres ; la carte reste masquée sans position).
Province corrigée en **Azilal** (adresse, page « commune »). Nouveau champ de paramètres : `social_linkedin`.
Déjà installé ? Mettre à jour ces valeurs dans le dashboard (Paramètres), ou `php artisan db:seed --class=SiteContentSeeder` ne remplace pas les valeurs existantes.
