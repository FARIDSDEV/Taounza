<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Deliberation;

class DeliberationAdminController extends CrudController
{
    protected string $model = Deliberation::class;
    protected string $section = 'council';
    protected array $files = ['file' => 'deliberations'];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'deliberation_date';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'council_session_id' => ['nullable', 'exists:council_sessions,id'],
            'reference' => ['required', 'string', 'max:50', \Illuminate\Validation\Rule::unique('deliberations', 'reference')->ignore($id)],
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            'deliberation_date' => ['required', 'date'],
            'file' => ['nullable', 'file', 'mimes:pdf', 'mimetypes:application/pdf', 'max:10240', new \App\Rules\SafePdf()],
        ];
    }
}
