<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\News;
use Illuminate\Database\Seeder;

class NewsSeeder extends Seeder
{
    public function run(): void
    {
        $categoryIds = Category::pluck('id')->all();

        $items = [
            ['avis-concours-recrutement', 'إعلان عن مباراة توظيف بجماعة تاونزة', 'Avis de concours de recrutement'],
            ['session-ordinaire-aout', 'اجتماع الدورة العادية لشهر غشت', 'Session ordinaire du mois d’août'],
            ['travaux-amenagement-routier', 'انطلاق أشغال تهيئة الطريق الرابطة بين الدواوير', 'Lancement des travaux d’aménagement routier'],
            ['campagne-reboisement', 'حملة تشجير في إطار المبادرة البيئية المحلية', 'Campagne de reboisement locale'],
            ['aides-sociales', 'توزيع مساعدات اجتماعية على الأسر المعوزة', 'Distribution d’aides sociales aux familles démunies'],
            ['campagne-vaccination', 'انطلاق حملة التلقيح ضد الأمراض الموسمية', 'Lancement de la campagne de vaccination'],
            ['visite-chantiers', 'زيارة عاملة الإقليم لأوراش الجماعة', 'Visite aux chantiers de la commune'],
            ['formation-agriculteurs', 'تنظيم دورة تكوينية لفائدة الفلاحين', 'Session de formation pour les agriculteurs'],
            ['terrain-proximite', 'افتتاح الملعب الجماعي للقرب', 'Inauguration du terrain de proximité'],
            ['campagne-proprete', 'حملة نظافة بمشاركة جمعيات المجتمع المدني', 'Campagne de propreté avec les associations'],
        ];

        foreach ($items as $i => [$slug, $ar, $fr]) {
            News::updateOrCreate(['slug' => $slug], [
                'title_ar' => $ar,
                'title_fr' => $fr,
                'content_ar' => $ar . '. سيتم نشر التفاصيل الكاملة من طرف إدارة الجماعة عبر لوحة التحكم.',
                'content_fr' => $fr . '. Le contenu complet sera publié par l’administration via le tableau de bord.',
                'category_id' => $categoryIds ? $categoryIds[$i % count($categoryIds)] : null,
                'published_at' => now()->subDays($i * 3),
                'status' => 'published',
                'featured' => $i < 3,
            ]);
        }
    }
}
