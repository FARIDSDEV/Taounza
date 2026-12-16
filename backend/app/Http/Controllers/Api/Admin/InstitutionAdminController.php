<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Institution;

class InstitutionAdminController extends CrudController
{
    protected string $model = Institution::class;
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
            'type_ar' => ['nullable', 'string', 'max:255'],
            'type_fr' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
