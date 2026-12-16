<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\GalleryImage;

class GalleryImageAdminController extends CrudController
{
    protected string $model = GalleryImage::class;
    protected string $section = 'gallery';
    protected array $files = ['image' => 'gallery'];
    protected array $extra = [];
    protected array $with = ['album'];
    protected string $orderBy = 'id';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'gallery_album_id' => ['required', 'exists:gallery_albums,id'],
            'caption_ar' => ['nullable', 'string', 'max:255'],
            'caption_fr' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
            'image' => $id ? ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096', new \App\Rules\SafeImage()] : ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096', new \App\Rules\SafeImage()],
        ];
    }
}
