<?php

namespace App\Http\Controllers;

use App\Support\SeoMeta;
use App\Support\SeoResolver;
use Illuminate\Http\Request;

/*
 * Serves the built React app (resources/spa/index.html, see deploy/build-frontend.sh) with
 * per-URL SEO tags injected, and a real 404 status for unknown pages.
 */
class SpaController extends Controller
{
    public function __invoke(Request $request)
    {
        $file = resource_path('spa/index.html');

        if (! is_file($file)) {
            return response('Frontend not built. Run deploy/build-frontend.sh', 503);
        }

        $seo = SeoResolver::resolve($request->path());
        $html = SeoMeta::inject(file_get_contents($file), $seo['meta'], $seo['jsonld'] ?? null);

        $response = response($html, $seo['status'])->header('Content-Type', 'text/html; charset=UTF-8');

        if (! empty($seo['meta']['noindex'])) {
            $response->header('X-Robots-Tag', 'noindex, nofollow');
        }

        return $response;
    }
}
