<?php

namespace App\Http\Requests;

use App\Models\CouncilMember;
use Illuminate\Foundation\Http\FormRequest;

class StoreCouncilMemberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', CouncilMember::class) ?? false;
    }

    public function rules(): array
    {
        return [
            'name_ar' => ['required', 'string', 'max:255'],
            'name_fr' => ['required', 'string', 'max:255'],
            'position_ar' => ['required', 'string', 'max:255'],
            'position_fr' => ['required', 'string', 'max:255'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048', new \App\Rules\SafeImage()],
            'bio_ar' => ['nullable', 'string'],
            'bio_fr' => ['nullable', 'string'],
            'display_order' => ['integer', 'min:0'],
            'is_president' => ['boolean'],
        ];
    }
}
