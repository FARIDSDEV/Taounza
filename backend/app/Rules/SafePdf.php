<?php

namespace App\Rules;

use App\Support\FileInspector;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Http\UploadedFile;

// Use together with ['file', 'mimes:pdf', 'mimetypes:application/pdf', 'max:...'].
class SafePdf implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value instanceof UploadedFile && ! FileInspector::pdfIsSafe($value->getRealPath(), (bool) config('security.strict_pdf', true))) {
            $fail('The :attribute must be a valid PDF without scripts or embedded files.');
        }
    }
}
