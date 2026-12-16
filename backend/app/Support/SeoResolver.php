<?php

namespace App\Support;

use App\Models\News;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Support\Str;

/*
 * Maps a public URL path to its SEO data (title, description, image, JSON-LD) and HTTP status.
 * Server-side tags are in Arabic (primary language of the site); the React app then updates
 * them in the visitor's chosen language.
 */
final class SeoResolver
{
    public const SITE = 'جماعة تاونزة';

    // Pages with a fixed URL. [title, description, noindex]
    private const STATIC = [
        'commune' => ['تاونزة', 'تعرف على جماعة تاونزة: نبذة، المعطيات الأساسية، الدواوير، المرافق والموقع الجغرافي.'],
        'conseil' => ['المجلس الجماعي', 'رئيس وأعضاء المجلس الجماعي لتاونزة، اللجان، اختصاصات المجلس، الدورات والمقررات.'],
        'projets' => ['مشاريع الجماعة', 'مشاريع جماعة تاونزة وحالة تقدم إنجازها وميزانياتها.'],
        'documents' => ['وثائق الجماعة', 'الميزانية، المحاضر، التقارير، القوانين والمقررات الصادرة عن جماعة تاونزة.'],
        'marches-publics' => ['الصفقات العمومية', 'طلبات العروض والصفقات والإعلانات ونتائج الصفقات العمومية لجماعة تاونزة.'],
        'actualites' => ['مستجدات', 'آخر أخبار وإعلانات وأنشطة جماعة تاونزة.'],
        'galerie' => ['معرض الصور', 'صور من أنشطة ومشاريع جماعة تاونزة.'],
        'videos' => ['الفيديوهات', 'فيديوهات وتقارير مصورة عن أنشطة جماعة تاونزة.'],
        'services/shakayat' => ['الشكايات والاقتراحات', 'تقدموا بشكايتكم أو اقتراحكم إلى جماعة تاونزة وتتبعوا معالجته برقم التتبع.'],
        'services' => ['خدمات عن بعد', 'الخدمات الإلكترونية لجماعة تاونزة: الشكايات، الاقتراحات وطلب المعلومات.'],
        'contact' => ['التواصل معنا', 'تواصلوا مع جماعة تاونزة.'],
        'tracking' => ['تتبع الشكاية', 'تتبع حالة شكايتكم برقم التتبع.', true],
        'search' => ['البحث', 'البحث في موقع جماعة تاونزة.', true],
    ];

    private const PAGE_SLUGS = ['departements', 'gouvernance', 'observatoire'];

    public static function resolve(string $path): array
    {
        $path = trim($path, '/');
        $default = [
            'site_name' => 'الجماعة الترابية تاونزة',
            'image' => url('/og-default.png'),
            'url' => url($path === '' ? '/' : $path),
            'type' => 'website',
        ];

        if ($path === '') {
            return ['status' => 200, 'jsonld' => self::organization(), 'meta' => $default + [
                'title' => 'الموقع الرسمي لجماعة تاونزة',
                'description' => 'بوابتكم الرقمية للتعرف على أخبار ومستجدات وخدمات ومشاريع جماعة تاونزة.',
            ]];
        }

        if ($path === 'admin' || str_starts_with($path, 'admin/')) {
            return ['status' => 200, 'meta' => $default + ['title' => 'الإدارة | ' . self::SITE, 'description' => 'فضاء الإدارة', 'noindex' => true]];
        }

        if (in_array($path, self::PAGE_SLUGS, true) && ($page = Page::where('slug', $path)->first())) {
            return self::fromPage($page, $default);
        }

        if (isset(self::STATIC[$path])) {
            [$title, $description] = self::STATIC[$path];

            return ['status' => 200, 'meta' => $default + [
                'title' => $title . ' | ' . self::SITE, 'description' => $description, 'noindex' => self::STATIC[$path][2] ?? false,
            ]];
        }

        if (preg_match('#^actualites/([^/]+)$#', $path, $m)) {
            $news = News::query()->published()->where('slug', $m[1])->first();

            return $news ? self::fromNews($news, $default) : self::notFound($default);
        }

        if (preg_match('#^p/([^/]+)$#', $path, $m)) {
            $page = Page::where('slug', $m[1])->first();

            return $page ? self::fromPage($page, $default) : self::notFound($default);
        }

        return self::notFound($default);
    }

    private static function fromNews(News $news, array $default): array
    {
        $description = Str::limit(trim(strip_tags($news->content_ar)), 160);
        $image = $news->image ? asset('storage/' . $news->image) : $default['image'];

        return [
            'status' => 200,
            'meta' => ['title' => $news->title_ar . ' | ' . self::SITE, 'description' => $description, 'image' => $image, 'type' => 'article'] + $default,
            'jsonld' => [
                '@context' => 'https://schema.org',
                '@type' => 'NewsArticle',
                'headline' => Str::limit($news->title_ar, 110, ''),
                'description' => $description,
                'image' => [$image],
                'inLanguage' => 'ar',
                'datePublished' => optional($news->published_at)->toIso8601String(),
                'dateModified' => optional($news->updated_at)->toIso8601String(),
                'mainEntityOfPage' => $default['url'],
                'publisher' => ['@type' => 'Organization', 'name' => 'الجماعة الترابية تاونزة',
                    'logo' => ['@type' => 'ImageObject', 'url' => $default['image']]],
            ],
        ];
    }

    private static function fromPage(Page $page, array $default): array
    {
        $description = $page->meta_description_ar ?: Str::limit(trim(strip_tags((string) $page->content_ar)), 160);

        return ['status' => 200, 'meta' => [
            'title' => $page->title_ar . ' | ' . self::SITE,
            'description' => $description ?: 'جماعة تاونزة',
        ] + $default];
    }

    private static function notFound(array $default): array
    {
        return ['status' => 404, 'meta' => [
            'title' => 'الصفحة غير موجودة | ' . self::SITE, 'description' => 'الصفحة المطلوبة غير موجودة.', 'noindex' => true,
        ] + $default];
    }

    private static function organization(): array
    {
        $org = array_filter([
            '@context' => 'https://schema.org',
            '@type' => 'GovernmentOrganization',
            'name' => 'الجماعة الترابية تاونزة',
            'alternateName' => 'Commune de Taounza',
            'url' => url('/'),
            'logo' => url('/og-default.png'),
            'telephone' => Setting::get('contact_phone'),
            'email' => Setting::get('contact_email'),
        ]);

        if ($address = Setting::get('contact_address_ar')) {
            $org['address'] = ['@type' => 'PostalAddress', 'streetAddress' => $address, 'addressCountry' => 'MA'];
        }

        return $org;
    }
}
