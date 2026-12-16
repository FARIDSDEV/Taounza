<?php

namespace Database\Seeders;

use App\Models\Douar;
use App\Models\Institution;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;

// Demo content for what used to be hard-coded in the React app. Edit it from the dashboard.
class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // Phone and e-mail are deliberately NOT seeded: enter the real ones in the dashboard (Paramètres).
            'contact_address_ar' => 'الجماعة الترابية تاونزة، إقليم أزيلال', 'contact_address_fr' => 'Commune Territoriale de Taounza, Province d’Azilal',
            'president_name_ar' => 'رئيس المجلس الجماعي لتاونزة', 'president_name_fr' => 'Président du conseil communal de Taounza',
            'president_message_ar' => 'نعمل جميعا، مجلسا وإدارة وساكنة، من أجل تنمية مستدامة تليق بجماعة تاونزة وتستجيب لتطلعات المواطنات والمواطنين.',
            'president_message_fr' => 'Nous œuvrons tous, conseil, administration et population, pour un développement durable à la hauteur des attentes des citoyennes et citoyens de Taounza.',
            'stat_population' => 12400, 'stat_area_km2' => 96, 'stat_altitude_m' => 850,
            'province_ar' => 'إقليم أزيلال', 'province_fr' => 'Province d’Azilal',
            'region_ar' => 'جهة بني ملال خنيفرة', 'region_fr' => 'Région Béni Mellal-Khénifra',
            // map_lat / map_lng are not seeded: set the exact position in Paramètres, the map stays hidden until then.
        ];
        foreach ($settings as $key => $value) {
            Setting::firstOrCreate(['key' => $key], ['value' => $value]);
        }

        $pages = [
            ['commune', 'تاونزة', 'Taounza',
                'تقع جماعة تاونزة بإقليم أزيلال، وتتميز بطابعها الفلاحي والجبلي، حيث تعتمد ساكنتها أساسا على زراعة الزيتون وتربية الماشية. تعرف الجماعة في السنوات الأخيرة دينامية تنموية من خلال مشاريع البنية التحتية والتجهيزات الاجتماعية.',
                "La commune de Taounza, relevant de la province d'Azilal, se caractérise par son cachet agricole et montagneux. La population vit principalement de l'oléiculture et de l'élevage. La commune connaît ces dernières années une dynamique de développement à travers des projets d'infrastructure et d'équipements sociaux."],
            ['conseil-competences', 'اختصاصات المجلس', 'Compétences du conseil',
                "دراسة والمصادقة على الميزانية والحساب الإداري للجماعة\nإعداد برامج التنمية المحلية وتتبع تنفيذها\nتدبير الأملاك الجماعية والمرافق العمومية المحلية\nاتخاذ القرارات المتعلقة بالتعمير وإعداد التراب\nالموافقة على اتفاقيات الشراكة والتعاون اللامركزي",
                "Étude et approbation du budget et du compte administratif de la commune\nÉlaboration des programmes de développement local et suivi de leur exécution\nGestion du patrimoine communal et des équipements publics locaux\nDécisions relatives à l'urbanisme et à l'aménagement du territoire\nApprobation des conventions de partenariat et de coopération décentralisée"],
            ['departements', 'أقسام الجماعة', 'Services de la commune', 'سيتم نشر لائحة أقسام الجماعة ومهامها قريبا.', 'La liste des services de la commune et de leurs missions sera publiée prochainement.'],
            ['gouvernance', 'الحكامة وجودة الخدمات', 'Gouvernance et qualité des services', 'سيتم نشر مؤشرات الحكامة وجودة الخدمات قريبا.', 'Les indicateurs de gouvernance et de qualité des services seront publiés prochainement.'],
            ['observatoire', 'الرصد الحضري', 'Observatoire urbain', 'سيتم نشر معطيات الرصد الحضري قريبا.', "Les données de l'observatoire urbain seront publiées prochainement."],
        ];
        foreach ($pages as [$slug, $tAr, $tFr, $cAr, $cFr]) {
            Page::firstOrCreate(['slug' => $slug], ['title_ar' => $tAr, 'title_fr' => $tFr, 'content_ar' => $cAr, 'content_fr' => $cFr]);
        }

        $douars = [['دوار أولاد يعيش', 'Douar Ouled Yaich', 1200], ['دوار البور', 'Douar El Bour', 950], ['دوار الغابة', 'Douar El Ghaba', 780],
            ['دوار أيت بويحيى', 'Douar Ait Bouyahya', 1100], ['دوار الزاوية', 'Douar Ezzawia', 690], ['دوار تاسريرت', 'Douar Tasrirt', 860]];
        foreach ($douars as $i => [$ar, $fr, $pop]) {
            Douar::firstOrCreate(['name_fr' => $fr], ['name_ar' => $ar, 'population' => $pop, 'display_order' => $i]);
        }

        $institutions = [['المدرسة الجماعاتية تاونزة', 'Groupe scolaire Taounza', 'تعليم', 'Éducation'], ['المستوصف الجماعي', 'Dispensaire communal', 'صحة', 'Santé'],
            ['دار الشباب', 'Maison des jeunes', 'ثقافة وشباب', 'Jeunesse & culture'], ['السوق الأسبوعي', 'Souk hebdomadaire', 'اقتصاد', 'Économie']];
        foreach ($institutions as $i => [$ar, $fr, $tAr, $tFr]) {
            Institution::firstOrCreate(['name_fr' => $fr], ['name_ar' => $ar, 'type_ar' => $tAr, 'type_fr' => $tFr, 'display_order' => $i]);
        }
    }
}
