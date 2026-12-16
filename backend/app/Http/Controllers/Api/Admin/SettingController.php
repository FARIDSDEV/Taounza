<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Douar;
use App\Models\Institution;
use App\Models\Setting;
use Illuminate\Http\Request;

// Site-wide settings (contact details, social links, president's message, key figures).
// Only whitelisted keys can be stored; never put secrets here — GET /api/settings is public.
class SettingController extends Controller
{
    private const RULES = [
        'contact_phone' => ['nullable', 'string', 'max:50'],
        'contact_email' => ['nullable', 'email', 'max:255'],
        'contact_address_ar' => ['nullable', 'string', 'max:255'],
        'contact_address_fr' => ['nullable', 'string', 'max:255'],
        'social_facebook' => ['nullable', 'url:http,https', 'max:255'],
        'social_youtube' => ['nullable', 'url:http,https', 'max:255'],
        'social_instagram' => ['nullable', 'url:http,https', 'max:255'],
        'social_linkedin' => ['nullable', 'url:http,https', 'max:255'],
        'social_x' => ['nullable', 'url:http,https', 'max:255'],
        'president_name_ar' => ['nullable', 'string', 'max:255'],
        'president_name_fr' => ['nullable', 'string', 'max:255'],
        'president_message_ar' => ['nullable', 'string', 'max:2000'],
        'president_message_fr' => ['nullable', 'string', 'max:2000'],
        'stat_population' => ['nullable', 'integer', 'min:0'],
        'stat_area_km2' => ['nullable', 'numeric', 'min:0'],
        'stat_altitude_m' => ['nullable', 'integer', 'min:0'],
        'province_ar' => ['nullable', 'string', 'max:255'],
        'province_fr' => ['nullable', 'string', 'max:255'],
        'region_ar' => ['nullable', 'string', 'max:255'],
        'region_fr' => ['nullable', 'string', 'max:255'],
        'map_lat' => ['nullable', 'numeric', 'between:-90,90'],
        'map_lng' => ['nullable', 'numeric', 'between:-180,180'],
    ];

    private function all(): array
    {
        $stored = Setting::query()->pluck('value', 'key')->all();

        return collect(array_keys(self::RULES))->mapWithKeys(fn ($k) => [$k => $stored[$k] ?? null])->all();
    }

    // GET /api/settings — public (+ computed counters).
    public function publicIndex()
    {
        return response()->json(['data' => $this->all() + [
            'douars_count' => Douar::count(),
            'institutions_count' => Institution::count(),
        ]]);
    }

    // GET /api/admin/settings
    public function show(Request $request)
    {
        abort_unless($request->user()?->canManage('settings'), 403, 'Forbidden.');

        return response()->json(['data' => $this->all()]);
    }

    // PUT /api/admin/settings
    public function update(Request $request)
    {
        abort_unless($request->user()?->canManage('settings'), 403, 'Forbidden.');

        $data = $request->validate(self::RULES);

        foreach ($data as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return response()->json(['data' => $this->all()]);
    }
}
