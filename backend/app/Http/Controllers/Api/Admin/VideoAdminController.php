<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Video;

class VideoAdminController extends CrudController
{
    protected string $model = Video::class;
    protected string $section = 'gallery';
    protected array $files = ['thumbnail' => 'videos'];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'published_at';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            // Only YouTube links are accepted (they are embedded on the public site).
            'youtube_url' => ['required', 'url:https', 'max:255', 'regex:/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//'],
            'published_at' => ['nullable', 'date'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096', new \App\Rules\SafeImage()],
        ];
    }
}
