<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ReplyComplaintRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('complaint')) ?? false;
    }

    public function rules(): array
    {
        return [
            'message' => ['required', 'string', 'max:3000'],
        ];
    }
}
