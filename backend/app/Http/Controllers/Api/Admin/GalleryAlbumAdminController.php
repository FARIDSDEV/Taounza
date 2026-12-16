<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\GalleryAlbum;

class GalleryAlbumAdminController extends CrudController
{
    protected string $model = GalleryAlbum::class;
    protected string $section = 'gallery';
    protected array $files = ['cover' => 'gallery'];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'id';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096', new \App\Rules\SafeImage()],
        ];
    }

    // GET /api/gallery/albums — public: albums with their photos, for the /galerie page.
    public function publicAlbums()
    {
        $albums = GalleryAlbum::query()->with('images')->latest('id')->get()->map(function ($a) {
            return [
                'id' => $a->id, 'title_ar' => $a->title_ar, 'title_fr' => $a->title_fr,
                'cover_url' => $a->cover ? asset('storage/' . $a->cover) : null,
                'images' => $a->images->map(fn ($i) => [
                    'id' => $i->id, 'image' => asset('storage/' . $i->image),
                    'caption_ar' => $i->caption_ar, 'caption_fr' => $i->caption_fr,
                ])->values(),
            ];
        });

        return response()->json(['data' => $albums]);
    }
}
