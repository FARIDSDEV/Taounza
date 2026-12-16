<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Douar;

class DouarAdminController extends CrudController
{
    protected string $model = Douar::class;
    protected string $section = 'pages';
    protected array $files = [];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'display_order';
    protected string $orderDir = 'asc';

    protected function rules(?int $id = null): array
    {
        return [
            'name_ar' => ['required', 'string', 'max:255'],
            'name_fr' => ['required', 'string', 'max:255'],
            'population' => ['nullable', 'integer', 'min:0'],
            'display_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
