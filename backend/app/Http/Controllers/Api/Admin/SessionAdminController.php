<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\CouncilSession;

class SessionAdminController extends CrudController
{
    protected string $model = CouncilSession::class;
    protected string $section = 'council';
    protected array $files = ['minutes_file' => 'sessions'];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'session_date';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'type_ar' => ['required', 'string', 'max:255'],
            'type_fr' => ['required', 'string', 'max:255'],
            'session_date' => ['required', 'date'],
            'agenda_items_count' => ['required', 'integer', 'min:0', 'max:500'],
            'minutes_file' => ['nullable', 'file', 'mimes:pdf', 'mimetypes:application/pdf', 'max:10240', new \App\Rules\SafePdf()],
        ];
    }
}
