<?php

namespace App\Http\Controllers;

use App\Models\News;
use App\Models\Page;
use Illuminate\Support\Facades\Cache;

class SeoController extends Controller
{
    private const FIXED = [
        '/' => '1.0', '/actualites' => '0.9', '/commune' => '0.8', '/conseil' => '0.8', '/projets' => '0.8',
        '/documents' => '0.7', '/marches-publics' => '0.7', '/galerie' => '0.5', '/videos' => '0.5',
        '/services/shakayat' => '0.6',
    ];
    // Pages whose content is shown inside other screens, not at /p/<slug>.
    private const EMBEDDED_PAGES = ['commune', 'conseil-competences'];
    private const OWN_URL_PAGES = ['departements', 'gouvernance', 'observatoire'];

    public function robots()
    {
        $body = implode("\n", [
            'User-agent: *',
            'Disallow: /admin',
            'Disallow: /api/',
            'Disallow: /search',
            'Disallow: /tracking',
            '',
            'Sitemap: ' . url('/sitemap.xml'),
            '',
        ]);

        return response($body, 200)->header('Content-Type', 'text/plain; charset=UTF-8');
    }

    public function sitemap()
    {
        // Rebuilt at most once an hour.
        $xml = Cache::remember('sitemap.xml', 3600, fn () => $this->build());

        return response($xml, 200)->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    private function build(): string
    {
        $urls = [];
        foreach (self::FIXED as $path => $priority) {
            $urls[] = [url($path), null, $priority];
        }

        foreach (Page::query()->whereNotIn('slug', self::EMBEDDED_PAGES)->get() as $page) {
            $path = in_array($page->slug, self::OWN_URL_PAGES, true) ? '/' . $page->slug : '/p/' . $page->slug;
            $urls[] = [url($path), $page->updated_at, '0.5'];
        }

        News::query()->published()->latest('published_at')->limit(5000)->get(['slug', 'updated_at'])
            ->each(fn ($n) => $urls[] = [url('/actualites/' . $n->slug), $n->updated_at, '0.7']);

        $e = fn ($v) => htmlspecialchars($v, ENT_XML1 | ENT_QUOTES, 'UTF-8');
        $out = '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($urls as [$loc, $date, $priority]) {
            $out .= '  <url><loc>' . $e($loc) . '</loc>'
                . ($date ? '<lastmod>' . $date->toDateString() . '</lastmod>' : '')
                . '<priority>' . $priority . '</priority></url>' . "\n";
        }

        return $out . '</urlset>' . "\n";
    }
}
