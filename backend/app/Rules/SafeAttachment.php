<?php

namespace App\Rules;

use App\Support\FileInspector;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Http\UploadedFile;

// Citizen attachments: a safe PDF or a safe image, nothing else.
class SafeAttachment implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! $value instanceof UploadedFile) {
            return;
        }

        $path = $value->getRealPath();
        $isImage = FileInspector::imageInfo($path) !== null;
        $isPdf = ! $isImage && FileInspector::pdfIsSafe($path, (bool) config('security.strict_pdf', true));

        if (! $isImage && ! $isPdf) {
            $fail('The :attribute must be a valid PDF (without scripts) or a JPG/PNG/WebP image.');
        }
    }
}
