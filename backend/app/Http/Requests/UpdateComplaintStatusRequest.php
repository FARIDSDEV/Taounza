<?php

namespace App\Http\Requests;

use App\Models\Complaint;
use Illuminate\Foundation\Http\FormRequest;

class UpdateComplaintStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('complaint')) ?? false;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', 'in:new,processing,processed,rejected'],
            'assigned_to' => ['nullable', 'exists:users,id'],
        ];
    }
}
