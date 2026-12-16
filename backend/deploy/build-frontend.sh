#!/usr/bin/env sh
# Builds the React app and installs it where Laravel serves it:
#   assets -> backend/public/   |   index.html -> backend/resources/spa/index.html (SEO tags are injected into it)
# Run from the backend/ folder:  sh deploy/build-frontend.sh
set -e
cd "$(dirname "$0")/../../frontend"
npm install
npm run build                      # uses .env.production -> VITE_API_URL=/api (same domain)
cd ../backend
mkdir -p resources/spa
cp -r ../frontend/dist/. public/
mv public/index.html resources/spa/index.html
php artisan cache:forget sitemap.xml 2>/dev/null || true
echo "Frontend installed. Visit your site root."
