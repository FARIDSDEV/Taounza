<?php

namespace App\Support;

/*
 * Framework-free: injects <title>, description, canonical, Open Graph, Twitter Card, robots and
 * JSON-LD into the built SPA index.html. Social crawlers (Facebook, WhatsApp, X, LinkedIn) do not
 * run JavaScript, so these tags must be present in the HTML the server sends.
 */
final class SeoMeta
{
    public static function inject(string $html, array $m, ?array $jsonLd = null): string
    {
        $e = fn ($v) => htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

        // Drop the defaults shipped in index.html; ours replace them.
        $html = preg_replace('#<title>.*?</title>#is', '', $html);
        $html = preg_replace('#<meta\s+(?:name|property)="(?:description|robots|og:[^"]*|twitter:[^"]*)"[^>]*>\s*#i', '', $html);
        $html = preg_replace('#<link\s+rel="canonical"[^>]*>\s*#i', '', $html);

        $tags = [
            '<title>' . $e($m['title']) . '</title>',
            '<meta name="description" content="' . $e($m['description']) . '">',
            '<link rel="canonical" href="' . $e($m['url']) . '">',
            '<meta property="og:type" content="' . $e($m['type'] ?? 'website') . '">',
            '<meta property="og:site_name" content="' . $e($m['site_name']) . '">',
            '<meta property="og:title" content="' . $e($m['title']) . '">',
            '<meta property="og:description" content="' . $e($m['description']) . '">',
            '<meta property="og:url" content="' . $e($m['url']) . '">',
            '<meta property="og:image" content="' . $e($m['image']) . '">',
            '<meta property="og:locale" content="ar_MA">',
            '<meta property="og:locale:alternate" content="fr_FR">',
            '<meta name="twitter:card" content="summary_large_image">',
            '<meta name="twitter:title" content="' . $e($m['title']) . '">',
            '<meta name="twitter:description" content="' . $e($m['description']) . '">',
            '<meta name="twitter:image" content="' . $e($m['image']) . '">',
        ];

        if (! empty($m['noindex'])) {
            $tags[] = '<meta name="robots" content="noindex, nofollow">';
        }

        if ($jsonLd) {
            // HEX_TAG/HEX_AMP: "</script>" inside a value can never close the block.
            $json = json_encode($jsonLd, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
            $tags[] = '<script type="application/ld+json">' . $json . '</script>';
        }

        $block = "    " . implode("\n    ", $tags) . "\n  ";

        return preg_replace('#</head>#i', $block . '</head>', $html, 1);
    }
}
