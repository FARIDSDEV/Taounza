<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Page;

class PageAdminController extends CrudController
{
    protected string $model = Page::class;
    protected string $section = 'pages';
    protected array $files = [];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'title_fr';
    protected string $orderDir = 'asc';

    protected function rules(?int $id = null): array
    {
        return [
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:100', 'alpha_dash', \Illuminate\Validation\Rule::unique('pages', 'slug')->ignore($id)],
            'content_ar' => ['nullable', 'string'],
            'content_fr' => ['nullable', 'string'],
            'meta_description_ar' => ['nullable', 'string', 'max:255'],
            'meta_description_fr' => ['nullable', 'string', 'max:255'],
        ];
    }

    // GET /api/pages/{slug} — public.
    public function showPublic(string $slug)
    {
        return response()->json(['data' => $this->present(Page::where('slug', $slug)->firstOrFail())]);
    }
}
