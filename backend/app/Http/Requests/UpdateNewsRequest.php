<?php

namespace App\Http\Requests;

use App\Models\News;
use Illuminate\Foundation\Http\FormRequest;

class UpdateNewsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('news')) ?? false;
    }

    public function rules(): array
    {
        return [
            'slug' => ['sometimes', 'required', 'string', 'max:255', 'alpha_dash', \Illuminate\Validation\Rule::unique('news', 'slug')->ignore($this->route('news'))],
            'title_ar' => ['sometimes', 'required', 'string', 'max:255'],
            'title_fr' => ['sometimes', 'required', 'string', 'max:255'],
            'content_ar' => ['sometimes', 'required', 'string'],
            'content_fr' => ['sometimes', 'required', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096', new \App\Rules\SafeImage()],
            'category_id' => ['nullable', 'exists:categories,id'],
            'published_at' => ['nullable', 'date'],
            'status' => ['sometimes', 'required', 'in:draft,published'],
            'featured' => ['boolean'],
        ];
    }
}
