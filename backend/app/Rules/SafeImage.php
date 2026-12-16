<?php

namespace App\Rules;

use App\Support\FileInspector;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Http\UploadedFile;

// JPEG / PNG / WebP that actually decode, within the pixel budget (no SVG, GIF or disguised files).
class SafeImage implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value instanceof UploadedFile && FileInspector::imageInfo($value->getRealPath()) === null) {
            $fail('The :attribute must be a valid JPG, PNG or WebP image.');
        }
    }
}
