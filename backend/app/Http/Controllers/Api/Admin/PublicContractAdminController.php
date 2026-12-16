<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\PublicContract;

class PublicContractAdminController extends CrudController
{
    protected string $model = PublicContract::class;
    protected string $section = 'contracts';
    protected array $files = ['document' => 'contracts'];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'publication_date';
    protected string $orderDir = 'desc';

    protected function rules(?int $id = null): array
    {
        return [
            'reference' => ['required', 'string', 'max:50', \Illuminate\Validation\Rule::unique('public_contracts', 'reference')->ignore($id)],
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'budget' => ['nullable', 'numeric', 'min:0'],
            'publication_date' => ['required', 'date'],
            'deadline' => ['required', 'date', 'after_or_equal:publication_date'],
            'status' => ['required', 'in:open,closed,awarded'],
            'document' => ['nullable', 'file', 'mimes:pdf', 'mimetypes:application/pdf', 'max:10240', new \App\Rules\SafePdf()],
        ];
    }
}
