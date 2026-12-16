<?php

namespace Database\Seeders;

use App\Models\Committee;
use App\Models\CouncilMember;
use App\Models\CouncilSession;
use App\Models\Deliberation;
use Illuminate\Database\Seeder;

class CouncilSeeder extends Seeder
{
    public function run(): void
    {
        $members = [
            ['رئيس المجلس الجماعي', 'Président du conseil communal', 'الرئيس', 'Président', true],
            ['النائب الأول للرئيس', 'Premier vice-président', 'نائب الرئيس', 'Vice-président', false],
            ['النائب الثاني للرئيس', 'Deuxième vice-président', 'نائب الرئيس', 'Vice-président', false],
            ['رئيسة لجنة الشؤون الاجتماعية', 'Présidente de la commission sociale', 'رئيسة لجنة', 'Présidente de commission', false],
            ['عضو المجلس', 'Conseiller communal (1)', 'عضو', 'Conseiller', false],
            ['عضوة المجلس', 'Conseillère communale', 'عضوة', 'Conseillère', false],
            ['عضو المجلس', 'Conseiller communal (2)', 'عضو', 'Conseiller', false],
        ];

        $created = [];
        foreach ($members as $i => [$nAr, $nFr, $pAr, $pFr, $pres]) {
            $created[] = CouncilMember::updateOrCreate(['name_fr' => $nFr], [
                'name_ar' => $nAr, 'position_ar' => $pAr, 'position_fr' => $pFr,
                'is_president' => $pres, 'display_order' => $i,
                'bio_ar' => 'عضو منتخب بالمجلس الجماعي لتاونزة.',
                'bio_fr' => 'Membre élu du conseil communal de Taounza.',
            ]);
        }

        $committees = [
            ['لجنة الميزانية والشؤون المالية والبرمجة', 'Commission du budget, des affaires financières et de la programmation'],
            ['لجنة التعمير وإعداد التراب وتنمية الاقتصاد المحلي', 'Commission de l’urbanisme et de l’aménagement du territoire'],
            ['لجنة المرافق العمومية والخدمات', 'Commission des équipements publics et des services'],
            ['لجنة الشؤون الاجتماعية والثقافية والبيئية', 'Commission des affaires sociales, culturelles et environnementales'],
        ];
        foreach ($committees as $k => [$ar, $fr]) {
            $c = Committee::updateOrCreate(['name_fr' => $fr], ['name_ar' => $ar]);
            $c->members()->syncWithoutDetaching([$created[$k]->id, $created[$k + 1]->id]);
        }

        $sessions = [
            ['دورة عادية', 'Session ordinaire', '2026-08-14', 6],
            ['دورة عادية', 'Session ordinaire', '2026-05-10', 8],
            ['دورة استثنائية', 'Session extraordinaire', '2026-02-02', 3],
        ];
        foreach ($sessions as $i => [$tAr, $tFr, $date, $items]) {
            $s = CouncilSession::updateOrCreate(['session_date' => $date], [
                'type_ar' => $tAr, 'type_fr' => $tFr, 'agenda_items_count' => $items,
            ]);
            $n = 14 - $i;
            Deliberation::updateOrCreate(['reference' => sprintf('D-2026-%03d', $n)], [
                'council_session_id' => $s->id,
                'title_ar' => "مقرر رقم $n - $tAr",
                'title_fr' => "Délibération n°$n - $tFr",
                'deliberation_date' => $date,
            ]);
        }
    }
}
