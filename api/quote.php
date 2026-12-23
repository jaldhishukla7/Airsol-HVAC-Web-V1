<?php
/**
 * Airsol HVAC – quote request endpoint for the static site on Hostinger.
 *
 * Replaces the Next.js Server Action src/app/actions/quote.ts.
 * POST JSON (same fields as src/lib/quote-schema.ts) and get JSON back:
 *   { "ok": true,  "reference": "AQ-20261203-7K2Q" }
 *   { "ok": false, "error": "...", "fieldErrors": { "phone": "..." } }
 *
 * No secrets live in this file. Private data (rate-limit counters, the
 * submissions log and the optional Resend config) is kept in a folder
 * OUTSIDE public_html:
 *   public_html/api/quote.php  ->  ../../airsol-private/
 * On Hostinger that is /home/<user>/domains/airsolhvac.com/airsol-private/
 *
 * Email: if airsol-private/quote-config.php exists and returns a
 * 'resend_api_key', mail goes through Resend (like src/lib/email.ts).
 * Otherwise it uses Hostinger's built-in PHP mail().
 *
 * Requires PHP 8.1+.
 */

declare(strict_types=1);

date_default_timezone_set('Asia/Kolkata');

/* ------------------------------------------------------------------ */
/* Settings (mirror src/lib/site.ts, src/lib/email.ts, rate-limit.ts)  */
/* ------------------------------------------------------------------ */

const SITE_EMAIL         = 'sales@airsolhvac.com';
const SITE_PHONE_DISPLAY = '+91 81418 48212';
const DEFAULT_FROM       = 'Airsol Website <website@airsolhvac.com>';
const RATE_LIMIT         = 5;          // requests ...
const RATE_WINDOW_SEC    = 10 * 60;    // ... per 10 minutes per IP
const MAX_BODY_BYTES     = 64 * 1024;
const MAX_FILE_BYTES     = 10 * 1024 * 1024; // 10 MB max drawing upload
const DRAWING_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'jpg', 'jpeg', 'png', 'xlsx'];

$PRIVATE_DIR = dirname(__DIR__, 2) . '/airsol-private';

/* ------------------------------------------------------------------ */
/* Response helpers                                                    */
/* ------------------------------------------------------------------ */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

function respond(array $body, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function make_reference(): string
{
    $chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $suffix = '';
    for ($i = 0; $i < 4; $i++) {
        $suffix .= $chars[random_int(0, 35)];
    }
    return 'AQ-' . date('Ymd') . '-' . $suffix;
}

/** JavaScript-style String.prototype.trim (also strips NBSP, BOM, Unicode spaces). */
function js_trim(string $s): string
{
    return (string) preg_replace('/^[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+|[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+$/u', '', $s);
}

/** Length as JavaScript counts it (UTF-16 code units), so limits match Zod. */
function js_len(string $s): int
{
    if (function_exists('mb_convert_encoding')) {
        return intdiv(strlen((string) mb_convert_encoding($s, 'UTF-16LE', 'UTF-8')), 2);
    }
    return (int) preg_match_all('/./us', $s);
}

function too_big(int $max): string
{
    return "Too big: expected string to have <={$max} characters";
}

function type_name(mixed $v): string
{
    return match (true) {
        $v === null      => 'null',
        is_bool($v)      => 'boolean',
        is_int($v), is_float($v) => 'number',
        is_array($v)     => array_is_list($v) ? 'array' : 'object',
        default          => gettype($v),
    };
}

/* ------------------------------------------------------------------ */
/* Request checks                                                      */
/* ------------------------------------------------------------------ */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

// Only accept submissions from this site's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $host = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
    if ($originHost === '' || $originHost !== $host) {
        respond(['ok' => false, 'error' => 'Request not allowed.'], 403);
    }
}

$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
$isMultipart = str_contains($contentType, 'multipart/form-data');

if ($isMultipart) {
    if ($_POST === [] && $_FILES === [] && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
        respond([
            'ok' => false,
            'error' => 'Uploaded file exceeds the server upload limit (max 10 MB).',
            'fieldErrors' => ['drawing' => 'Drawing file must be 10 MB or smaller.'],
        ], 413);
    }
    $input = $_POST;
} else {
    $raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
        respond(['ok' => false, 'error' => 'Request too large.'], 413);
    }
    $input = json_decode($raw, true);
    if (!is_array($input) || array_is_list($input) && $input !== []) {
        respond(['ok' => false, 'error' => 'Invalid request.'], 400);
    }
}

/* ------------------------------------------------------------------ */
/* Project types: exported at build time from content/types.ts        */
/* (src/app/api/project-types.json/route.ts -> out/api/project-types.json) */
/* ------------------------------------------------------------------ */

$projectTypes = []; // value => label
$ptFile = __DIR__ . '/project-types.json';
if (is_readable($ptFile)) {
    $list = json_decode((string) file_get_contents($ptFile), true);
    if (is_array($list)) {
        foreach ($list as $p) {
            if (is_array($p) && isset($p['value']) && is_string($p['value'])) {
                $projectTypes[$p['value']] = is_string($p['label'] ?? null) ? $p['label'] : $p['value'];
            }
        }
    }
}

/* ------------------------------------------------------------------ */
/* Validation – mirrors src/lib/quote-schema.ts                        */
/* ------------------------------------------------------------------ */

$errors = [];
$data = [];

/**
 * Reads a string field. Returns null when the field is absent.
 * Records a type error (like Zod) when the value is not a string.
 */
$str = function (string $key, bool $required) use ($input, &$errors): ?string {
    if (!array_key_exists($key, $input) || $input[$key] === null && !$required) {
        if ($required) {
            $errors[$key] ??= 'Invalid input: expected string, received undefined';
        }
        return null;
    }
    $v = $input[$key];
    if (!is_string($v)) {
        $errors[$key] ??= 'Invalid input: expected string, received ' . type_name($v);
        return null;
    }
    return $v;
};

// name: trim, min 2, max 80
$v = $str('name', true);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) < 2)       $errors['name'] ??= 'Enter your name.';
    elseif (js_len($v) > 80)  $errors['name'] ??= too_big(80);
    $data['name'] = $v;
}

// company: optional, trim, max 120
$v = $str('company', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 120) $errors['company'] ??= too_big(120);
    $data['company'] = $v;
}

// phone: trim, regex
$v = $str('phone', true);
if ($v !== null) {
    $v = js_trim($v);
    if (!preg_match('/^\+?[0-9][0-9\s\-()]{6,19}$/u', $v)) {
        $errors['phone'] ??= 'Enter a phone number with country code, e.g. +91 98765 43210.';
    }
    $data['phone'] = $v;
}

// email: Zod v4 email pattern, max 160
$v = $str('email', true);
if ($v !== null) {
    if (!preg_match("/^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$/", $v)) {
        $errors['email'] ??= 'Enter a valid email address.';
    } elseif (js_len($v) > 160) {
        $errors['email'] ??= too_big(160);
    }
    $data['email'] = $v;
}

// projectType: one of PROJECT_TYPES values
$v = $input['projectType'] ?? null;
if (!is_string($v) || $v === '') {
    $errors['projectType'] ??= 'Choose a project type.';
} elseif ($projectTypes !== [] && !array_key_exists($v, $projectTypes)) {
    $errors['projectType'] ??= 'Choose a project type.';
} elseif ($projectTypes === [] && !preg_match('/^[A-Za-z0-9_\-]{1,60}$/', $v)) {
    // project-types.json missing: still reject anything that is not a plain slug.
    $errors['projectType'] ??= 'Choose a project type.';
} else {
    $data['projectType'] = $v;
}

// area: optional, trim, up to 9 digits with optional 2 decimals
$v = $str('area', false);
if ($v !== null) {
    $v = js_trim($v);
    if (!preg_match('/^[0-9]{0,9}(\.[0-9]{1,2})?$/', $v)) {
        $errors['area'] ??= 'Enter the area as a number of square feet.';
    }
    $data['area'] = $v;
}

// city: optional, trim, max 80
$v = $str('city', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 80) $errors['city'] ??= too_big(80);
    $data['city'] = $v;
}

// country: optional, trim, max 80
$v = $str('country', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 80) $errors['country'] ??= too_big(80);
    $data['country'] = $v;
}

// productCategory: optional, trim, max 80
$v = $str('productCategory', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 80) $errors['productCategory'] ??= too_big(80);
    $data['productCategory'] = $v;
}

// quantity: optional, trim, max 80
$v = $str('quantity', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 80) $errors['quantity'] ??= too_big(80);
    $data['quantity'] = $v;
}

// message: trim, min 10, max 4000
$v = $str('message', true);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) < 10)        $errors['message'] ??= 'Tell us a little about the project (at least 10 characters).';
    elseif (js_len($v) > 4000)  $errors['message'] ??= too_big(4000);
    $data['message'] = $v;
}

// website: honeypot, must be empty
$v = $str('website', false);
if ($v !== null && $v !== '') {
    $errors['website'] ??= too_big(0);
}

// source: optional, max 200
$v = $str('source', false);
if ($v !== null) {
    if (js_len($v) > 200) $errors['source'] ??= too_big(200);
    $data['source'] = $v;
}

/** Validates an optional uploaded drawing file against extension, size, MIME, and magic header rules. */
function inspect_drawing_upload(array $file): array
{
    $errCode = $file['error'] ?? UPLOAD_ERR_NO_FILE;
    if ($errCode === UPLOAD_ERR_NO_FILE) {
        return ['present' => false];
    }
    if ($errCode === UPLOAD_ERR_INI_SIZE || $errCode === UPLOAD_ERR_FORM_SIZE) {
        return ['error' => 'Drawing file must be 10 MB or smaller.'];
    }
    if ($errCode !== UPLOAD_ERR_OK) {
        return ['error' => 'File upload failed. Please try again.'];
    }

    $tmpName  = (string) ($file['tmp_name'] ?? '');
    $origName = (string) ($file['name'] ?? '');
    if ($tmpName === '' || !is_uploaded_file($tmpName)) {
        return ['error' => 'Invalid file upload.'];
    }

    $ext = strtolower((string) pathinfo($origName, PATHINFO_EXTENSION));
    if ($ext === '' || !in_array($ext, DRAWING_EXTENSIONS, true)) {
        return ['error' => 'Unsupported file type. Allowed formats: PDF, DWG, DXF, JPG, PNG, XLSX.'];
    }

    $size = @filesize($tmpName);
    if ($size === false || $size <= 0) {
        return ['error' => 'The uploaded file is empty.'];
    }
    if ($size > MAX_FILE_BYTES) {
        return ['error' => 'Drawing file must be 10 MB or smaller.'];
    }

    $detectedMime = '';
    if (function_exists('finfo_open')) {
        $finfo = @finfo_open(FILEINFO_MIME_TYPE);
        if ($finfo !== false) {
            $detected = @finfo_file($finfo, $tmpName);
            if (is_string($detected)) $detectedMime = strtolower($detected);
            finfo_close($finfo);
        }
    }
    $clientMime = strtolower(trim((string) ($file['type'] ?? '')));
    $head = (string) @file_get_contents($tmpName, false, null, 0, 16);

    $allowedMimes = [
        'pdf'  => ['application/pdf'],
        'jpg'  => ['image/jpeg', 'image/pjpeg'],
        'jpeg' => ['image/jpeg', 'image/pjpeg'],
        'png'  => ['image/png'],
        'xlsx' => ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'application/octet-stream'],
        'dwg'  => ['application/acad', 'application/x-acad', 'application/autocad_dwg', 'image/vnd.dwg', 'application/dwg', 'application/octet-stream'],
        'dxf'  => ['application/dxf', 'image/vnd.dwg', 'image/vnd.dxf', 'image/x-dxf', 'text/plain', 'application/octet-stream'],
    ];

    if ($detectedMime !== '' && !in_array($detectedMime, $allowedMimes[$ext], true)) {
        return ['error' => 'File contents do not match the declared file type.'];
    }
    if ($clientMime !== '' && !in_array($clientMime, $allowedMimes[$ext], true)) {
        return ['error' => 'Unsupported content type for this drawing file.'];
    }

    $magicOk = match ($ext) {
        'pdf'         => str_starts_with($head, '%PDF-'),
        'png'         => str_starts_with($head, "\x89PNG\r\n\x1a\n"),
        'jpg', 'jpeg' => str_starts_with($head, "\xFF\xD8\xFF"),
        'xlsx'        => str_starts_with($head, 'PK'),
        'dwg'         => str_starts_with($head, 'AC10'),
        'dxf'         => !preg_match('/<\?php|<script\b|<html\b/i', $head),
        default       => false,
    };
    if (!$magicOk) {
        return ['error' => 'File header does not match a valid ' . strtoupper($ext) . ' file.'];
    }

    $emailMime = match ($ext) {
        'pdf'         => 'application/pdf',
        'jpg', 'jpeg' => 'image/jpeg',
        'png'         => 'image/png',
        'xlsx'        => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'dwg'         => 'application/acad',
        'dxf'         => 'application/dxf',
    };

    $safeOrig = preg_replace('/[^A-Za-z0-9._-]/', '_', basename($origName));
    if (!is_string($safeOrig) || $safeOrig === '' || $safeOrig === '.' || $safeOrig === '..') {
        $safeOrig = 'drawing.' . $ext;
    }

    return [
        'present'  => true,
        'tmpName'  => $tmpName,
        'ext'      => $ext,
        'size'     => $size,
        'mime'     => $emailMime,
        'origName' => $safeOrig,
    ];
}

$drawingInfo = ['present' => false];
if (isset($_FILES['drawing'])) {
    if (!is_array($_FILES['drawing']) || is_array($_FILES['drawing']['error'] ?? null)) {
        $errors['drawing'] = 'Upload one drawing file at a time.';
    } else {
        $drawingInfo = inspect_drawing_upload($_FILES['drawing']);
        if (isset($drawingInfo['error'])) {
            $errors['drawing'] = $drawingInfo['error'];
        }
    }
}

if ($errors !== []) {
    // A filled honeypot means a bot: pretend success so it learns nothing.
    if (isset($errors['website'])) {
        respond(['ok' => true, 'reference' => make_reference()]);
    }
    respond(['ok' => false, 'error' => 'Some fields need attention.', 'fieldErrors' => $errors]);
}

/* ------------------------------------------------------------------ */
/* Private storage (outside public_html)                               */
/* ------------------------------------------------------------------ */

function private_dir(string $dir): ?string
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return null;
    }
    // Belt and braces, in case the folder is ever inside a web root.
    $ht = $dir . '/.htaccess';
    if (!is_file($ht)) {
        @file_put_contents($ht, "Require all denied\n");
    }
    return is_writable($dir) ? $dir : null;
}

$store = private_dir($PRIVATE_DIR);

/* ------------------------------------------------------------------ */
/* Rate limit: 5 requests per 10 minutes per IP (sliding window)       */
/* ------------------------------------------------------------------ */

/** @return array{allowed: bool, retryAfterSec: int} */
function rate_limit(string $dir, string $key, int $limit, int $windowSec): array
{
    $file = $dir . '/ratelimit.json';
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        return ['allowed' => true, 'retryAfterSec' => 0]; // fail open, never block real customers
    }
    flock($fh, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($fh), true);
    if (!is_array($hits)) $hits = [];

    $now = microtime(true);
    // Drop expired entries for everyone, which keeps the file small.
    foreach ($hits as $k => $times) {
        $hits[$k] = array_values(array_filter((array) $times, fn($t) => is_numeric($t) && $now - $t < $windowSec));
        if ($hits[$k] === []) unset($hits[$k]);
    }

    $recent = $hits[$key] ?? [];
    if (count($recent) >= $limit) {
        $result = ['allowed' => false, 'retryAfterSec' => (int) ceil($windowSec - ($now - $recent[0]))];
    } else {
        $recent[] = $now;
        $hits[$key] = $recent;
        $result = ['allowed' => true, 'retryAfterSec' => 0];
    }

    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    return $result;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$limit = rate_limit($store ?? sys_get_temp_dir(), 'quote:' . hash('sha256', $ip), RATE_LIMIT, RATE_WINDOW_SEC);
if (!$limit['allowed']) {
    $minutes = (int) ceil($limit['retryAfterSec'] / 60);
    respond([
        'ok' => false,
        'error' => "Too many requests from this connection. Try again in {$minutes} minutes, or call " . SITE_PHONE_DISPLAY . '.',
    ]);
}

/* ------------------------------------------------------------------ */
/* Email – same subject, body and recipient as src/lib/email.ts        */
/* ------------------------------------------------------------------ */

$config = [];
if ($store !== null && is_readable($store . '/quote-config.php')) {
    $loaded = include $store . '/quote-config.php';
    if (is_array($loaded)) $config = $loaded;
}

$reference = make_reference();
$savedAttachment = null;
if (($drawingInfo['present'] ?? false) === true) {
    $uploadsDir = $store !== null ? private_dir($store . '/uploads') : null;
    $storedName = $reference . '-' . bin2hex(random_bytes(8)) . '.' . $drawingInfo['ext'];
    $bytes      = @file_get_contents((string) $drawingInfo['tmpName']);
    if ($bytes === false) {
        respond(['ok' => false, 'error' => 'Could not read the uploaded drawing file.'], 400);
    }
    if ($uploadsDir !== null) {
        $destPath = $uploadsDir . '/' . $storedName;
        if (!@move_uploaded_file((string) $drawingInfo['tmpName'], $destPath)) {
            @file_put_contents($destPath, $bytes, LOCK_EX);
        }
    }
    $savedAttachment = [
        'filename'   => (string) $drawingInfo['origName'],
        'storedName' => $storedName,
        'mime'       => (string) $drawingInfo['mime'],
        'size'       => (int) $drawingInfo['size'],
        'bytes'      => $bytes,
    ];
}

$q = $data + [
    'company' => '',
    'productCategory' => '',
    'quantity' => '',
    'area' => '',
    'city' => '',
    'country' => '',
    'source' => '',
];

$rows = [
    ['Reference', $reference],
    ['Name', $q['name']],
    ['Company', $q['company'] !== '' ? $q['company'] : '-'],
    ['Phone', $q['phone']],
    ['Email', $q['email']],
    ['Project type', $projectTypes[$q['projectType']] ?? $q['projectType']],
    ['Product category', $q['productCategory'] !== '' ? $q['productCategory'] : '-'],
    ['Quantity', $q['quantity'] !== '' ? $q['quantity'] : '-'],
    ['Area (sq ft)', $q['area'] !== '' ? $q['area'] : '-'],
    ['City', $q['city'] !== '' ? $q['city'] : '-'],
    ['Country', $q['country'] !== '' ? $q['country'] : '-'],
    ['Drawing attachment', $savedAttachment !== null ? ($savedAttachment['filename'] . ' (' . round($savedAttachment['size'] / 1024, 1) . ' KB)') : '-'],
    ['Sent from', $q['source'] !== '' ? $q['source'] : '-'],
    ['Message', $q['message']],
];

$esc = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');

$text = implode("\n", array_map(fn($r) => "{$r[0]}: {$r[1]}", $rows));
$html = '<h2 style="font-family:Arial,sans-serif;color:#0B2545">New quote request ' . $esc($reference) . "</h2>\n"
      . '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">' . "\n"
      . implode('', array_map(
            fn($r) => '<tr><td style="color:#5B6B7A;vertical-align:top">' . $r[0] . '</td><td style="white-space:pre-wrap">' . $esc((string) $r[1]) . '</td></tr>',
            $rows
        ))
      . "\n</table>";

$oneLine = fn(string $s): string => trim((string) preg_replace('/[\r\n\t]+/', ' ', $s));
$subject = $oneLine("Quote request {$reference}: {$q['name']}" . ($q['company'] !== '' ? " ({$q['company']})" : ''));
$from    = $oneLine((string) ($config['from'] ?? DEFAULT_FROM));
$to      = $oneLine((string) ($config['to'] ?? SITE_EMAIL));
$replyTo = $q['email']; // already validated, contains no line breaks

function send_via_resend(string $apiKey, array $payload): void
{
    $json = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    $headers = ['Authorization: Bearer ' . $apiKey, 'Content-Type: application/json'];

    if (function_exists('curl_init')) {
        $ch = curl_init('https://api.resend.com/emails');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $json,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
        ]);
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        if ($body === false) throw new RuntimeException("Resend error: {$err}");
    } else {
        $ctx = stream_context_create(['http' => [
            'method' => 'POST', 'header' => implode("\r\n", $headers), 'content' => $json,
            'timeout' => 15, 'ignore_errors' => true,
        ]]);
        $body = @file_get_contents('https://api.resend.com/emails', false, $ctx);
        $status = 0;
        foreach ($http_response_header ?? [] as $h) {
            if (preg_match('#^HTTP/\S+\s+(\d{3})#', $h, $m)) $status = (int) $m[1];
        }
        if ($body === false) throw new RuntimeException('Resend error: request failed');
    }
    if ($status < 200 || $status >= 300) {
        $msg = json_decode((string) $body, true)['message'] ?? "HTTP {$status}";
        throw new RuntimeException('Resend error: ' . $msg);
    }
}

function send_via_mail(
    string $from,
    string $to,
    string $replyTo,
    string $subject,
    string $text,
    string $html,
    ?array $attachment = null
): void {
    $altBoundary = 'alt' . bin2hex(random_bytes(10));
    $altBody = "--{$altBoundary}\r\n"
             . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
             . chunk_split(base64_encode($text))
             . "--{$altBoundary}\r\n"
             . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
             . chunk_split(base64_encode($html))
             . "--{$altBoundary}--\r\n";

    $headers = [
        'From: ' . $from,
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'X-Mailer: Airsol-Website',
    ];

    if ($attachment !== null) {
        $mixBoundary = 'mix' . bin2hex(random_bytes(10));
        $headers[]   = 'Content-Type: multipart/mixed; boundary="' . $mixBoundary . '"';
        $safeName    = str_replace(['"', "\r", "\n"], '', (string) $attachment['filename']);
        $body = "--{$mixBoundary}\r\n"
              . "Content-Type: multipart/alternative; boundary=\"{$altBoundary}\"\r\n\r\n"
              . $altBody
              . "--{$mixBoundary}\r\n"
              . "Content-Type: {$attachment['mime']}; name=\"{$safeName}\"\r\n"
              . "Content-Disposition: attachment; filename=\"{$safeName}\"\r\n"
              . "Content-Transfer-Encoding: base64\r\n\r\n"
              . chunk_split(base64_encode((string) $attachment['bytes']))
              . "--{$mixBoundary}--\r\n";
    } else {
        $headers[] = 'Content-Type: multipart/alternative; boundary="' . $altBoundary . '"';
        $body      = $altBody;
    }

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    // Envelope sender = the From address, which helps SPF on Hostinger.
    $params = '';
    if (preg_match('/<?([^<>\s]+@[^<>\s]+)>?\s*$/', $from, $m)) {
        $params = '-f' . $m[1];
    }
    if (!mail($to, $encodedSubject, $body, implode("\r\n", $headers), $params)) {
        throw new RuntimeException('mail() returned false');
    }
}

/* ------------------------------------------------------------------ */
/* Submissions log (JSON Lines, outside public_html)                   */
/* ------------------------------------------------------------------ */

function save_quote(?string $dir, array $record): void
{
    if ($dir === null) return;
    @file_put_contents(
        $dir . '/quotes.jsonl',
        json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n",
        FILE_APPEND | LOCK_EX
    );
}

$record = $data + [
    'reference' => $reference,
    'receivedAt' => (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d\TH:i:s.v\Z'),
    ...($savedAttachment !== null ? [
        'attachment' => [
            'storedName' => $savedAttachment['storedName'],
            'originalName' => $savedAttachment['filename'],
            'mime' => $savedAttachment['mime'],
            'size' => $savedAttachment['size'],
        ],
    ] : []),
];

try {
    $apiKey = (string) ($config['resend_api_key'] ?? '');
    if ($apiKey !== '') {
        $payload = [
            'from' => $from,
            'to' => [$to],
            'reply_to' => $replyTo,
            'subject' => $subject,
            'text' => $text,
            'html' => $html,
        ];
        if ($savedAttachment !== null) {
            $payload['attachments'] = [[
                'filename' => $savedAttachment['filename'],
                'content' => base64_encode((string) $savedAttachment['bytes']),
            ]];
        }
        send_via_resend($apiKey, $payload);
    } else {
        send_via_mail($from, $to, $replyTo, $subject, $text, $html, $savedAttachment);
    }
} catch (Throwable $e) {
    error_log('[quote] email failed: ' . $e->getMessage());
    save_quote($store, $record + ['emailed' => false]);
    respond([
        'ok' => false,
        'error' => 'Your request could not be emailed. Please email ' . SITE_EMAIL . ' or call ' . SITE_PHONE_DISPLAY . '.',
    ]);
}

save_quote($store, $record + ['emailed' => true]);
respond(['ok' => true, 'reference' => $reference]);