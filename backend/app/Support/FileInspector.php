<?php

namespace App\Support;

/*
 * Framework-free upload inspection (easy to unit-test).
 *  - PDF: must really be a PDF and must not carry active content.
 *  - Image: must decode as JPEG/PNG/WebP and stay under a pixel budget (decompression-bomb guard).
 *  - Re-encoding an image with GD drops EXIF (GPS...), embedded payloads and "polyglot" tricks.
 */
final class FileInspector
{
    public const MAX_PIXELS = 40_000_000;

    // PDF names that enable scripts, launching programs or hidden payloads.
    private const PDF_ACTIVE = '/\/(JavaScript|JS|Launch|EmbeddedFile|RichMedia|XFA)(?![A-Za-z0-9])/';

    /**
     * Best-effort filter, NOT an antivirus: content hidden inside compressed object streams is not
     * visible here. The real defences are: files served with nosniff as downloads, never executed,
     * and (recommended in production) a ClamAV scan. See deploy/ notes.
     */
    public static function pdfIsSafe(string|false $path, bool $strict = true): bool
    {
        // getRealPath() returns false for a failed/partial upload: that is a validation failure, not a crash.
        if (! is_string($path) || $path === '' || ! is_file($path)) {
            return false;
        }

        $content = @file_get_contents($path);
        if ($content === false || $content === '') {
            return false;
        }

        // A real PDF starts with %PDF- (readers tolerate up to 1 KB of junk before it).
        if (strpos(substr($content, 0, 1024), '%PDF-') === false) {
            return false;
        }

        if (! $strict) {
            return true;
        }

        // Undo name obfuscation such as /J#61vaScript before scanning.
        $normalized = preg_replace_callback('/#([0-9A-Fa-f]{2})/', fn ($m) => chr(hexdec($m[1])), $content);

        return preg_match(self::PDF_ACTIVE, $normalized ?? $content) !== 1;
    }

    /** @return array{0:int,1:int,2:int}|null [width, height, IMAGETYPE_*] */
    public static function imageInfo(string|false $path): ?array
    {
        if (! is_string($path) || $path === '' || ! is_file($path)) {
            return null;
        }

        $info = @getimagesize($path);
        if ($info === false) {
            return null;
        }

        [$w, $h, $type] = $info;
        $allowed = [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP];

        if (! in_array($type, $allowed, true) || $w < 1 || $h < 1 || $w * $h > self::MAX_PIXELS) {
            return null;
        }

        return [$w, $h, $type];
    }

    public static function gdAvailable(): bool
    {
        return extension_loaded('gd') && function_exists('imagecreatefromstring');
    }

    /** Decode + (optionally downscale) + re-encode. Returns false if the image cannot be decoded. */
    public static function reencode(string $src, string $dest, int $maxWidth = 2000): bool
    {
        $info = self::imageInfo($src);
        if (! $info || ! self::gdAvailable()) {
            return false;
        }

        [$w, $h, $type] = $info;
        $data = @file_get_contents($src);
        $img = $data === false ? false : @imagecreatefromstring($data);
        if (! $img) {
            return false;
        }

        if ($w > $maxWidth) {
            $newH = (int) round($h * $maxWidth / $w);
            $resized = imagecreatetruecolor($maxWidth, max(1, $newH));
            imagealphablending($resized, false);
            imagesavealpha($resized, true);
            imagefill($resized, 0, 0, imagecolorallocatealpha($resized, 0, 0, 0, 127));
            imagecopyresampled($resized, $img, 0, 0, 0, 0, $maxWidth, max(1, $newH), $w, $h);
            imagedestroy($img);
            $img = $resized;
        }

        imagesavealpha($img, true);
        $ok = match ($type) {
            IMAGETYPE_JPEG => imagejpeg($img, $dest, 85),
            IMAGETYPE_PNG => imagepng($img, $dest, 6),
            IMAGETYPE_WEBP => function_exists('imagewebp') && imagewebp($img, $dest, 85),
            default => false,
        };
        imagedestroy($img);

        return (bool) $ok;
    }

    public static function extensionFor(int $imageType): ?string
    {
        return [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'][$imageType] ?? null;
    }
}
