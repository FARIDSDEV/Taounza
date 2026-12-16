<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreComplaintRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'subject' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string', 'max:50'],
            'message' => ['required', 'string', 'max:5000'],
            // Safe PDF or JPG/PNG/WebP only, 5 MB max (content is inspected, not just the extension).
            'attachment' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:5120', new \App\Rules\SafeAttachment()],
            // Honeypot: hidden from humans, bots fill it in -> rejected.
            'website' => ['prohibited'],
        ];
    }
}
