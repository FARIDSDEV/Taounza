<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/*
 * Single entry point to persist uploaded files.
 *  - File names are random (never the client's name); the extension comes from the detected type.
 *  - Images are re-encoded (EXIF/GPS stripped, max 2000 px wide) when GD is available.
 *  - Use disk 'local' for private files (complaint attachments) and 'public' for site content.
 */
final class Uploads
{
    public static function store(UploadedFile $file, string $folder, string $disk = 'public'): string
    {
        $path = $file->getRealPath();
        abort_unless($path, 422, 'Upload failed.');
        $info = FileInspector::imageInfo($path);

        if ($info && FileInspector::gdAvailable()) {
            $ext = FileInspector::extensionFor($info[2]);
            $tmp = tempnam(sys_get_temp_dir(), 'tzimg');

            try {
                if ($ext && FileInspector::reencode($path, $tmp)) {
                    $name = trim($folder, '/') . '/' . Str::random(40) . '.' . $ext;
                    Storage::disk($disk)->put($name, file_get_contents($tmp));

                    return $name;
                }
            } finally {
                @unlink($tmp);
            }

            abort(422, 'Invalid or unsupported image.');
        }

        // PDFs and other validated files: Laravel names them randomly with the guessed extension.
        return $file->store($folder, $disk);
    }
}
