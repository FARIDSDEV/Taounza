<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name_ar' => 'إعلانات إدارية', 'name_fr' => 'Annonces', 'slug' => 'announcements'],
            ['name_ar' => 'أنشطة المجلس', 'name_fr' => 'Conseil', 'slug' => 'council-activities'],
            ['name_ar' => 'مشاريع الجماعة', 'name_fr' => 'Projets', 'slug' => 'projects-news'],
            ['name_ar' => 'اجتماعات المجلس', 'name_fr' => 'Réunions', 'slug' => 'meetings'],
        ];

        foreach ($categories as $c) {
            Category::updateOrCreate(['slug' => $c['slug']], $c + ['type' => 'news']);
        }
    }
}
