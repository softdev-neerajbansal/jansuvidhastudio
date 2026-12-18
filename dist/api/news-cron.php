<?php
// Hourly job: checks official sites, stores new headlines and sends push notifications.
// Called by the GitHub Actions schedule (header X-Cron-Key) or from the command line.
require __DIR__ . '/news-lib.php';
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

if (PHP_SAPI !== 'cli') {
    $want = news_config()['CRON_KEY'] ?? '';
    $got  = $_SERVER['HTTP_X_CRON_KEY'] ?? '';
    if ($want === '' || !hash_equals($want, $got)) { http_response_code(403); echo '{"error":"Forbidden"}'; exit; }
}
@set_time_limit(300);
ignore_user_abort(true);
$push = !in_array('--no-push', $argv ?? [], true);
echo json_encode(news_run($push), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
