<?php

namespace Database\Seeders;

use App\Models\Document;
use App\Models\GalleryAlbum;
use App\Models\GalleryImage;
use App\Models\Project;
use App\Models\PublicContract;
use App\Models\Video;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            ['تهيئة الطريق الرابطة بين الدواوير', 'Aménagement de la voirie inter-douars', 4200000, 65, 'ongoing'],
            ['بناء قاعة متعددة الاختصاصات', 'Construction d’une salle polyvalente', 2800000, 10, 'planned'],
            ['توسيع شبكة الماء الصالح للشرب', 'Extension du réseau d’eau potable', 3500000, 100, 'done'],
            ['تجهيز المستوصف الجماعي', 'Équipement du dispensaire communal', 950000, 40, 'ongoing'],
            ['إنارة عمومية بالطاقة الشمسية', 'Éclairage public solaire', 1600000, 0, 'planned'],
            ['تهيئة السوق الأسبوعي', 'Aménagement du souk hebdomadaire', 2100000, 100, 'done'],
        ];
        foreach ($projects as [$ar, $fr, $budget, $progress, $status]) {
            Project::updateOrCreate(['name_fr' => $fr], [
                'name_ar' => $ar, 'budget' => $budget, 'progress' => $progress, 'status' => $status,
                'description_ar' => 'مشروع تنموي ضمن برنامج عمل الجماعة.',
                'description_fr' => 'Projet inscrit au programme d’action communal.',
                'location' => 'تاونزة',
                'start_date' => now()->subMonths(6)->toDateString(),
                'end_date' => now()->addMonths(6)->toDateString(),
            ]);
        }

        // Metadata only — upload real PDFs via the admin API; 'documents/placeholder.pdf' is a stand-in path.
        $documents = [
            ['الميزانية التوقعية 2026', 'Budget prévisionnel 2026', 'budget'],
            ['محضر الدورة العادية - غشت 2026', 'PV session ordinaire - août 2026', 'pv'],
            ['النظام الداخلي للمجلس الجماعي', 'Règlement intérieur du conseil', 'reglement'],
            ['تقرير النشاط السنوي 2025', 'Rapport d’activité annuel 2025', 'rapport'],
            ['مقرر إحداث لجنة تتبع المشاريع', 'Décision de création de la commission de suivi', 'decision'],
            ['دفتر التحملات - صفقة تهيئة الطرق', 'Cahier des charges - marché de voirie', 'marche'],
            ['محضر الدورة العادية - ماي 2026', 'PV session ordinaire - mai 2026', 'pv'],
            ['الحساب الإداري 2025', 'Compte administratif 2025', 'budget'],
            ['قرار تنظيم السوق الأسبوعي', 'Arrêté d’organisation du souk', 'reglement'],
            ['تقرير تتبع المشاريع', 'Rapport de suivi des projets', 'rapport'],
        ];
        foreach ($documents as $i => [$ar, $fr, $cat]) {
            Document::updateOrCreate(['title_fr' => $fr], [
                'title_ar' => $ar, 'category' => $cat, 'file' => 'documents/placeholder.pdf',
                'language' => 'both', 'published_at' => now()->subDays(10 + $i * 17),
            ]);
        }

        $contracts = [
            ['AO-2026-05', 'تهيئة وتعبيد الطريق الرابطة بين الدواوير', 'Aménagement de la voirie inter-douars', 4200000, 'closed', '2026-07-01', '2026-08-15'],
            ['AO-2026-07', 'بناء قاعة متعددة الاختصاصات', 'Construction d’une salle polyvalente', 2800000, 'open', '2026-08-20', '2026-09-25'],
            ['AO-2026-03', 'توسيع شبكة الماء الصالح للشرب', 'Extension du réseau d’eau potable', 3500000, 'awarded', '2026-03-10', '2026-04-20'],
            ['BC-2026-11', 'اقتناء معدات مكتبية', 'Acquisition de matériel de bureau', 180000, 'closed', '2026-06-01', '2026-06-20'],
            ['AO-2026-09', 'إنارة عمومية بالطاقة الشمسية', 'Éclairage public solaire', 1600000, 'open', '2026-08-25', '2026-10-01'],
        ];
        foreach ($contracts as [$ref, $ar, $fr, $budget, $status, $pub, $deadline]) {
            PublicContract::updateOrCreate(['reference' => $ref], [
                'title_ar' => $ar, 'title_fr' => $fr, 'description' => $fr, 'budget' => $budget,
                'status' => $status, 'publication_date' => $pub, 'deadline' => $deadline,
            ]);
        }

        $album = GalleryAlbum::updateOrCreate(['title_fr' => 'Activités communales 2026'], ['title_ar' => 'أنشطة الجماعة 2026']);
        for ($i = 1; $i <= 10; $i++) {
            GalleryImage::updateOrCreate(['gallery_album_id' => $album->id, 'display_order' => $i], [
                'image' => 'gallery/placeholder.jpg', 'caption_ar' => 'من فعاليات الجماعة', 'caption_fr' => 'Activité communale',
            ]);
        }
        for ($i = 1; $i <= 5; $i++) {
            Video::updateOrCreate(['title_fr' => "Reportage communal #$i"], [
                'title_ar' => "تقرير جماعي رقم $i",
                'youtube_url' => 'https://www.youtube.com/watch?v=PLACEHOLDER' . $i,
                'published_at' => now()->subDays($i * 10),
            ]);
        }
    }
}
