# Checklist avant mise en production

- [ ] `APP_DEBUG=false`, `APP_ENV=production`, `FORCE_HTTPS=true`, HTTPS actif (Let's Encrypt).
- [ ] Aucun compte de démonstration : le seeder ne les crée que si `APP_ENV=local`. Créer le Super Admin avec un mot de passe fort (tinker).
- [ ] Utilisateur MySQL dédié (droits limités à la base `taounza`), mot de passe fort.
- [ ] `php artisan storage:link` ; nginx/Apache : interdire l'exécution de scripts dans `/storage` (voir `nginx.conf.example`).
- [ ] `php.ini` : `upload_max_filesize=12M`, `post_max_size=12M`, `expose_php=Off`.
- [ ] Dossiers `storage/` et `bootstrap/cache/` écrits par l'utilisateur PHP uniquement ; `.env` en lecture seule, hors web root si possible.
- [ ] Premier déploiement avec `CSP_REPORT_ONLY=true`, vérifier la console du navigateur, puis passer à `false`.
- [ ] Sauvegardes automatiques de la base et de `storage/app` (les pièces jointes des réclamations sont privées dans `storage/app/private`).
- [ ] Recommandé : antivirus ClamAV sur les envois (le filtre PDF intégré est un filtre « meilleur effort », pas un antivirus).
- [ ] `composer audit` et `npm audit` avant chaque mise en production ; mises à jour régulières.
- [ ] Soumettre `https://taounza.ma/sitemap.xml` dans Google Search Console.
