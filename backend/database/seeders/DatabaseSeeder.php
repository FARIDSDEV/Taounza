<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Demo accounts, one per role — LOCAL ENVIRONMENT ONLY.
        // In production create the first Super Admin via tinker (see README) with a strong password.
        if (app()->environment('local')) {
            $demo = [
                ['superadmin@taounza.ma', 'Super Admin', 'super_admin'],
                ['admin@taounza.ma', 'Admin', 'admin'],
                ['editor@taounza.ma', 'Editor', 'editor'],
                ['agent@taounza.ma', 'Agent', 'agent'],
            ];
            foreach ($demo as [$email, $name, $role]) {
                User::updateOrCreate(['email' => $email], [
                    'name' => $name, 'password' => 'Password123', 'role' => $role, 'is_active' => true,
                ]);
            }
        }

        $this->call([
            CategorySeeder::class,
            NewsSeeder::class,
            CouncilSeeder::class,
            ContentSeeder::class,
            SiteContentSeeder::class,
        ]);
    }
}
