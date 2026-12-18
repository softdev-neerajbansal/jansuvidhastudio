<?php
// Public feed: GET /api/news.php → latest govt job/exam headlines with official links.
require __DIR__ . '/news-lib.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');
header('X-Robots-Tag: noindex');
try {
    echo json_encode(news_public(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    http_response_code(500);
    echo '{"error":"Feed unavailable"}';
}
