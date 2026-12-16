<?php
// Framework-free tests for the security/SEO building blocks. Run:  php tests/standalone/run.php
// (needs PHP with the GD extension). The full PHPUnit suite for the API comes in PHASE 23.
require __DIR__ . '/../../app/Support/FileInspector.php';
require __DIR__ . '/../../app/Support/SeoMeta.php';

use App\Support\FileInspector as F;
use App\Support\SeoMeta;

$fails = 0;
function check(string $name, bool $ok): void { global $fails; echo ($ok ? 'PASS' : 'FAIL') . "  $name\n"; if (!$ok) $fails++; }

$dir = sys_get_temp_dir() . '/tz_tests_' . getmypid();
@mkdir($dir);
$pdf = "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[]/Count 0>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF";
$put = function ($n, $c) use ($dir) { file_put_contents("$dir/$n", $c); return "$dir/$n"; };

echo "== PDF ==\n";
check('valid pdf accepted', F::pdfIsSafe($put('ok.pdf', $pdf)));
check('/JavaScript rejected', !F::pdfIsSafe($put('js.pdf', str_replace('trailer', "3 0 obj<</S/JavaScript/JS(app.alert(1))>>endobj\ntrailer", $pdf))));
check('obfuscated /J#61vaScr#69pt rejected', !F::pdfIsSafe($put('obf.pdf', str_replace('trailer', "3 0 obj<</S/J#61vaScr#69pt>>endobj\ntrailer", $pdf))));
check('/EmbeddedFile rejected', !F::pdfIsSafe($put('emb.pdf', str_replace('trailer', "3 0 obj<</Type/EmbeddedFile>>endobj\ntrailer", $pdf))));
check('/JSONData is not a false positive', F::pdfIsSafe($put('json.pdf', str_replace('trailer', "3 0 obj<</Type/JSONData>>endobj\ntrailer", $pdf))));
check('php code renamed .pdf rejected', !F::pdfIsSafe($put('fake.pdf', "<?php system(\$_GET['c']); ?>")));
check('empty file rejected', !F::pdfIsSafe($put('empty.pdf', '')));
check('missing path (failed upload) rejected, no crash', !F::pdfIsSafe(false) && !F::pdfIsSafe('') && F::imageInfo(false) === null && F::imageInfo('/no/such/file') === null);

echo "== Images ==\n";
$im = imagecreatetruecolor(3000, 2000); imagefill($im, 0, 0, imagecolorallocate($im, 10, 80, 120));
imagepng($im, "$dir/big.png"); imagejpeg($im, "$dir/big.jpg"); imagedestroy($im);
check('real png accepted', F::imageInfo("$dir/big.png") !== null);
check('real jpeg accepted', F::imageInfo("$dir/big.jpg") !== null);
check('svg renamed .png rejected', F::imageInfo($put('x.png', '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')) === null);
check('pdf given as image rejected', F::imageInfo("$dir/ok.pdf") === null);
$bomb = imagecreate(7000, 7000); imagecolorallocate($bomb, 0, 0, 0); imagepng($bomb, "$dir/bomb.png"); imagedestroy($bomb);
check('bomb test file is a valid PNG of 49 MP', is_file("$dir/bomb.png") && (getimagesize("$dir/bomb.png")[0] ?? 0) === 7000);
check('49-megapixel image rejected (decompression bomb)', F::imageInfo("$dir/bomb.png") === null);

// PNG + trailing PHP (polyglot) and a JPEG carrying an EXIF-like APP1 segment
$put('poly.png', file_get_contents("$dir/big.png") . "<?php echo 'pwned'; ?>");
check('polyglot re-encoded', F::reencode("$dir/poly.png", "$dir/poly_out.png"));
check('polyglot payload stripped', strpos(file_get_contents("$dir/poly_out.png"), '<?php') === false);
check('downscaled to 2000 px', getimagesize("$dir/poly_out.png")[0] === 2000);

$small = imagecreatetruecolor(800, 600); imagejpeg($small, "$dir/small.jpg"); imagedestroy($small);
$jpg = file_get_contents("$dir/small.jpg");
$payload = "Exif\0\0SecretCameraGPS";
$withExif = substr($jpg, 0, 2) . "\xFF\xE1" . pack('n', strlen($payload) + 2) . $payload . substr($jpg, 2);
$put('exif.jpg', $withExif);
check('test image really carries metadata', strpos(file_get_contents("$dir/exif.jpg"), 'SecretCameraGPS') !== false);
check('jpeg still valid before re-encode', F::imageInfo("$dir/exif.jpg") !== null);
check('jpeg re-encoded', F::reencode("$dir/exif.jpg", "$dir/exif_out.jpg"));
check('metadata stripped', strpos(file_get_contents("$dir/exif_out.jpg"), 'SecretCameraGPS') === false);
check('small image not upscaled', getimagesize("$dir/exif_out.jpg")[0] === 800);

echo "== SEO injection ==\n";
$shell = '<!doctype html><html><head><meta charset="UTF-8"><title>Default</title><meta name="description" content="old"><meta property="og:title" content="old"><script type="module" src="/a.js"></script></head><body></body></html>';
$meta = ['title' => 'خبر "مهم" <script>alert(1)</script>', 'description' => "وصف & 'اختبار'", 'url' => 'https://t.ma/x', 'image' => 'https://t.ma/o.png', 'site_name' => 'S', 'type' => 'article'];
$out = SeoMeta::inject($shell, $meta, ['@type' => 'NewsArticle', 'headline' => '</script><script>alert(1)</script>']);
check('defaults replaced (one title, no old meta)', substr_count($out, '<title>') === 1 && strpos($out, 'content="old"') === false);
check('values are HTML-escaped', strpos($out, '&lt;script&gt;alert(1)&lt;/script&gt;') !== false);
check('JSON-LD cannot close its script block', substr_count($out, '</script>') === 2); // module script + ld+json
preg_match('#<script type="application/ld\+json">(.*?)</script>#s', $out, $m);
check('JSON-LD decodes to the original value', json_decode($m[1], true)['headline'] === '</script><script>alert(1)</script>');
check('app script preserved', strpos($out, 'src="/a.js"') !== false);
check('noindex only when requested', strpos($out, 'noindex') === false && strpos(SeoMeta::inject($shell, $meta + ['noindex' => true]), 'noindex, nofollow') !== false);

array_map('unlink', glob("$dir/*")); @rmdir($dir);
echo $fails === 0 ? "\nALL PASSED\n" : "\n$fails FAILED\n";
exit($fails ? 1 : 0);
