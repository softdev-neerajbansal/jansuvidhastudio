<?php
// Admin API for /admin/: POST JSON {password, action, ...}. Password = ADMIN_PASSWORD secret.
require __DIR__ . '/news-lib.php';
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function out($data, int $code = 200) { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['error' => 'Method not allowed'], 405);

// Brute-force guard: 8 wrong passwords per IP per 15 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? '?';
$fails = news_read('adminfails', []);
$fails = array_filter($fails, fn($f) => $f['at'] > time() - 900);
$mine = count(array_filter($fails, fn($f) => $f['ip'] === $ip));
if ($mine >= 8) out(['error' => 'Too many wrong attempts. Try again in 15 minutes.'], 429);

$in = json_decode(file_get_contents('php://input'), true) ?: [];
$want = news_config()['ADMIN_PASSWORD'] ?? '';
if ($want === '' || !hash_equals($want, (string) ($in['password'] ?? ''))) {
    $fails[] = ['ip' => $ip, 'at' => time()];
    news_write('adminfails', array_values($fails));
    out(['error' => 'Wrong password'], 401);
}

$clean = fn($s, $n) => mb_substr(trim(preg_replace('/\s+/u', ' ', (string) $s)), 0, $n);
$validUrl = fn($u) => preg_match('#^https://[^\s]+$#i', $u) === 1;

switch ($in['action'] ?? '') {
    case 'list':
        $store = news_read('news', ['items' => [], 'updated' => 0, 'report' => []]);
        out(['items' => array_slice($store['items'], 0, 200), 'updated' => $store['updated'] ?? 0, 'report' => $store['report'] ?? [],
             'pushlog' => array_slice(news_read('pushlog', []), 0, 20), 'pushesToday' => news_pushes_today(),
             'categories' => CATEGORIES, 'pushConfigured' => !empty(news_config()['ONESIGNAL_API_KEY'])]);

    case 'add':
        $title = $clean($in['title'] ?? '', 240);
        $url   = $clean($in['url'] ?? '', 500);
        $src   = $clean($in['source'] ?? '', 60);
        $cat   = isset(CATEGORIES[$in['cat'] ?? '']) ? $in['cat'] : 'other';
        if (mb_strlen($title) < 8)  out(['error' => 'Title is too short'], 400);
        if (!$validUrl($url))       out(['error' => 'Link must start with https://'], 400);
        if ($src === '')            out(['error' => 'Source name is required'], 400);
        $item = ['id' => news_id('manual:' . $src, $title), 'title' => $title, 'url' => $url, 'src' => 'manual', 'srcName' => $src,
                 'cat' => $cat, 'at' => time(), 'ord' => 0, 'seed' => false, 'manual' => true];
        news_locked(function () use ($item) {
            $store = news_read('news', ['items' => [], 'updated' => 0]);
            $store['items'] = array_values(array_filter($store['items'], fn($i) => $i['id'] !== $item['id']));
            array_unshift($store['items'], $item);
            news_write('news', $store);
        });
        $push = null;
        if (!empty($in['push'])) {
            $push = news_push('🆕 ' . $src . ' — new update', $title, SITE_URL . '/government-jobs/?cat=' . $cat . '&utm_source=push#latest', $cat);
        }
        out(['ok' => true, 'item' => $item, 'push' => $push]);

    case 'delete':
        $id = (string) ($in['id'] ?? '');
        news_locked(function () use ($id) {
            $store = news_read('news', ['items' => [], 'updated' => 0]);
            $store['items'] = array_values(array_filter($store['items'], fn($i) => $i['id'] !== $id));
            news_write('news', $store);
            $del = news_read('deleted', []);
            $del[] = $id;
            news_write('deleted', array_slice(array_values(array_unique($del)), -2000)); // never re-add from the fetcher
        });
        out(['ok' => true]);

    case 'push':
        $h = $clean($in['heading'] ?? '', 60);
        $m = $clean($in['message'] ?? '', 180);
        $u = $clean($in['url'] ?? '', 500) ?: SITE_URL . '/government-jobs/#latest';
        $cat = isset(CATEGORIES[$in['cat'] ?? '']) ? $in['cat'] : '';
        if ($h === '' || $m === '') out(['error' => 'Heading and message are required'], 400);
        if (!$validUrl($u)) out(['error' => 'Link must start with https://'], 400);
        [$ok, $info] = news_push($h, $m, $u, $cat);
        out(['ok' => $ok, 'info' => $info], $ok ? 200 : 502);

    case 'run':
        @set_time_limit(300);
        out(news_run(!empty($in['push'])));

    default:
        out(['error' => 'Unknown action'], 400);
}
