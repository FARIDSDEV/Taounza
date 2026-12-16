<?php

namespace App\Http\Requests;

use App\Models\Document;
use Illuminate\Foundation\Http\FormRequest;

class StoreDocumentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Document::class) ?? false;
    }

    public function rules(): array
    {
        return [
            'title_ar' => ['required', 'string', 'max:255'],
            'title_fr' => ['required', 'string', 'max:255'],
            'description_ar' => ['nullable', 'string'],
            'description_fr' => ['nullable', 'string'],
            'category' => ['required', 'in:budget,pv,reglement,rapport,decision,marche,administratif,autre'],
            // PDF only, 10 MB max — executables are never accepted.
            'file' => ['required', 'file', 'mimes:pdf', 'mimetypes:application/pdf', 'max:10240', new \App\Rules\SafePdf()],
            'language' => ['required', 'in:ar,fr,both'],
            'published_at' => ['nullable', 'date'],
        ];
    }
}
