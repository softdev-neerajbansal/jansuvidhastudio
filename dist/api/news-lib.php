<?php
/**
 * Shared code for the "Latest govt job updates" feed and push notifications.
 *
 * Copyright note: we only store a notice's headline, the date we first saw it and a link
 * to the official page/PDF. No notice text, images or PDFs are copied.
 */

ini_set('display_errors', '0');

const ONESIGNAL_APP_ID = '38f0987a-f572-45a7-a336-d95af8896555';
const SITE_URL         = 'https://jansuvidhastudio.mantrikatech.com';
const MAX_ITEMS        = 400;          // stored items
const MAX_AGE_DAYS     = 90;           // drop older items
const MAX_AUTO_PUSH_PER_DAY = 6;       // keep notifications useful, not spammy
const FLOOD_LIMIT      = 12;           // > this many "new" items from one source in one run = page redesign, don't push

const CATEGORIES = [
    'upsc'     => 'UPSC',
    'ssc'      => 'SSC',
    'railway'  => 'Railway',
    'bank'     => 'Bank & Insurance',
    'defence'  => 'Defence & Police',
    'teaching' => 'Teaching',
    'state'    => 'State Jobs',
    'other'    => 'Other Central',
];

/* Official sources. Only headlines + links are taken. */
const SOURCES = [
    ['id' => 'upsc',   'name' => 'UPSC',          'cat' => 'upsc',     'url' => 'https://upsc.gov.in/whats-new'],
    ['id' => 'ibps',   'name' => 'IBPS',          'cat' => 'bank',     'url' => 'https://www.ibps.in/'],
    ['id' => 'lic',    'name' => 'LIC',           'cat' => 'bank',     'url' => 'https://licindia.in/Careers', 'must' => '/recruit|engagement|appointment|vacanc|result|admit|exam|interview/iu'],
    ['id' => 'cisf',   'name' => 'CISF',          'cat' => 'defence',  'url' => 'https://cisf.gov.in/new/recruitment'],
    ['id' => 'ctet',   'name' => 'CTET (CBSE)',   'cat' => 'teaching', 'url' => 'https://ctet.nic.in/'],
    ['id' => 'kvs',    'name' => 'KVS',           'cat' => 'teaching', 'url' => 'https://kvsangathan.nic.in/', 'must' => '/भर्ती|recruit|अधिसूचना|notification|advertis/iu'],
    ['id' => 'isro',   'name' => 'ISRO',          'cat' => 'other',    'url' => 'https://www.isro.gov.in/Careers.html'],
    ['id' => 'mha',    'name' => 'Ministry of Home Affairs', 'cat' => 'other', 'url' => 'https://www.mha.gov.in/en/notifications/vacancies'],
    ['id' => 'uppbpb', 'name' => 'UP Police Board', 'cat' => 'defence', 'url' => 'https://uppbpb.gov.in/'],
    ['id' => 'bpsc',   'name' => 'BPSC (Bihar)',  'cat' => 'state',    'url' => 'https://bpsc.bihar.gov.in/'],
    ['id' => 'hssc',   'name' => 'HSSC (Haryana)', 'cat' => 'state',   'url' => 'https://hssc.gov.in/'],
    ['id' => 'dsssb',  'name' => 'DSSSB (Delhi)', 'cat' => 'state',    'url' => 'https://dsssb.delhi.gov.in/notice-of-exam', 'skip' => '/question bank|^notice of exam/iu'],
];

/* ── config & storage ─────────────────────────────────────── */
function news_config(): array {
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    $file = __DIR__ . '/config.local.php';
    $cfg = file_exists($file) ? (include $file) : [];
    foreach (['ONESIGNAL_API_KEY', 'ADMIN_PASSWORD', 'CRON_KEY'] as $k) {
        if (empty($cfg[$k]) && getenv($k)) $cfg[$k] = getenv($k);
    }
    return $cfg;
}

/** Data lives outside the deployed folder so a deploy never touches it. */
function news_data_dir(): string {
    $candidates = [dirname(__DIR__, 2) . '/jss-data', __DIR__ . '/data'];
    foreach ($candidates as $dir) {
        if (!is_dir($dir)) @mkdir($dir, 0755, true);
        if (is_dir($dir) && is_writable($dir)) {
            if (!file_exists("$dir/.htaccess")) @file_put_contents("$dir/.htaccess", "Require all denied\nDeny from all\n");
            if (!file_exists("$dir/index.html")) @file_put_contents("$dir/index.html", '');
            return $dir;
        }
    }
    throw new RuntimeException('No writable data directory');
}

function news_read(string $name, $default) {
    $f = news_data_dir() . "/$name.json";
    if (!file_exists($f)) return $default;
    $d = json_decode((string) file_get_contents($f), true);
    return is_array($d) ? $d : $default;
}

function news_write(string $name, $data): void {
    $f = news_data_dir() . "/$name.json";
    $tmp = "$f." . getmypid() . '.tmp';
    file_put_contents($tmp, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), LOCK_EX);
    rename($tmp, $f);
}

/** Run $fn while holding an exclusive lock so cron and admin never write at the same time. */
function news_locked(callable $fn) {
    $h = fopen(news_data_dir() . '/.lock', 'c');
    flock($h, LOCK_EX);
    try { return $fn(); } finally { flock($h, LOCK_UN); fclose($h); }
}

function news_norm(string $t): string {
    $t = mb_strtolower(preg_replace('/\s+/u', ' ', $t));
    return trim(preg_replace('/(open_in_new|new!?|नया)$/u', '', $t));
}

function news_id(string $src, string $title): string {
    return substr(sha1($src . '|' . news_norm($title)), 0, 16);
}

/* ── fetching ─────────────────────────────────────────────── */
function news_http_get(string $url): ?string {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS      => 4,
        CURLOPT_CONNECTTIMEOUT => 12,
        CURLOPT_TIMEOUT        => 25,
        CURLOPT_ENCODING       => '',
        // Several government sites have broken certificate chains; we only read public headlines.
        CURLOPT_SSL_VERIFYPEER => false,
        CURLOPT_SSL_VERIFYHOST => 0,
        CURLOPT_USERAGENT      => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
        CURLOPT_HTTPHEADER     => ['Accept: text/html,application/xhtml+xml', 'Accept-Language: en-IN,en;q=0.9,hi;q=0.8'],
    ]);
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    return ($body !== false && $code >= 200 && $code < 300 && strlen($body) > 1000) ? $body : null;
}

function news_abs_url(string $href, string $base): string {
    if (preg_match('#^https?://#i', $href)) return $href;
    $p = parse_url($base);
    $origin = $p['scheme'] . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : '');
    if (str_starts_with($href, '//')) return $p['scheme'] . ':' . $href;
    if (str_starts_with($href, '/')) return $origin . $href;
    $dir = preg_replace('#/[^/]*$#', '/', $p['path'] ?? '/');
    return $origin . $dir . $href;
}

/** Pull headline links out of an official page. Returns [[title, url], ...] in page order. */
function news_extract(string $html, array $src): array {
    $KW   = '/recruit|notification|notice|advertis|advt|vacanc|exam|result|admit|interview|selection|bharti|भर्ती|विज्ञापन|विज्ञप्ति|परीक्षा|परिणाम|अधिसूचना|apprentice|walk.?in|engagement|appointment|answer key|call letter|merit|cut.?off|schedule|post of|posts|registration/iu';
    $DOC  = '#\.pdf($|\?)|/file/|/uploads?/|FilesUploaded|/documents?/|latest-updates/#i';
    $oldYear = (int) date('Y') - 1;
    libxml_use_internal_errors(true);
    $d = new DOMDocument();
    $d->loadHTML('<?xml encoding="utf-8"?>' . $html, LIBXML_NONET | LIBXML_NOWARNING | LIBXML_NOERROR);
    $out = [];
    foreach ($d->getElementsByTagName('a') as $a) {
        $t = trim(preg_replace('/\s+/u', ' ', $a->textContent));
        $t = trim(preg_replace('/(open_in_new|\(?\s*new\s*\)?!?)$/iu', '', $t), " \t-–|:");
        $t = trim(preg_replace('/\s*read\s*m(ore)?\.*$/iu', '', $t));
        // SHOUTING HEADLINES → Title Case (easier to read on a phone)
        $letters = preg_replace('/[^A-Za-z]/', '', $t);
        if (strlen($letters) > 20 && preg_match_all('/[A-Z]/', $letters) / strlen($letters) > 0.8) $t = mb_convert_case(mb_strtolower($t), MB_CASE_TITLE);
        $h = trim($a->getAttribute('href'));
        if ($t === '' || $h === '' || $h[0] === '#' || stripos($h, 'javascript:') === 0 || stripos($h, 'mailto:') === 0) continue;
        $len = mb_strlen($t);
        if ($len < 28 || $len > 300 || str_contains($t, '{{')) continue;
        if (!preg_match($KW, $t)) continue;
        if (!empty($src['must']) && !preg_match($src['must'], $t)) continue;
        if (!empty($src['skip']) && preg_match($src['skip'], $t)) continue;
        // Old notices: every year mentioned is before last year.
        if (preg_match_all('/\b(20\d\d)\b/', $t, $ym) && max(array_map('intval', $ym[1])) < $oldYear) continue;
        // Must look like a specific notice: has a number/date, or links to a document.
        if (!preg_match('/\d/u', $t) && !preg_match($DOC, $h)) continue;
        // Skip the site's own name / navigation headings.
        if (preg_match('/^(.*(commission|board|sangathan|organisation|government of)[^:]*)$/iu', $t) && !preg_match('/\d/', $t)) continue;
        $key = news_norm($t);
        if (isset($out[$key])) continue;
        $out[$key] = [mb_substr($t, 0, 240), news_abs_url($h, $src['url'])];
        if (count($out) >= 40) break;
    }
    return array_values($out);
}

/* ── push (OneSignal) ─────────────────────────────────────── */
/** Sends one web push. $cat = category key, or '' for every subscriber. Returns [ok, info]. */
function news_push(string $heading, string $message, string $url, string $cat = ''): array {
    $key = news_config()['ONESIGNAL_API_KEY'] ?? '';
    if ($key === '') return [false, 'ONESIGNAL_API_KEY not configured'];

    $body = [
        'app_id'         => ONESIGNAL_APP_ID,
        'target_channel' => 'push',
        'headings'       => ['en' => mb_substr($heading, 0, 60)],
        'contents'       => ['en' => mb_substr($message, 0, 180)],
        'url'            => $url,
        'chrome_web_icon'=> SITE_URL . '/icon-192.png',
        'chrome_web_badge'=> SITE_URL . '/icon-badge.png',
        'ttl'            => 86400 * 3,
    ];
    if ($cat !== '' && isset(CATEGORIES[$cat])) {
        $body['filters'] = [
            ['field' => 'tag', 'key' => 'all', 'relation' => '=', 'value' => '1'],
            ['operator' => 'OR'],
            ['field' => 'tag', 'key' => 'cat_' . $cat, 'relation' => '=', 'value' => '1'],
        ];
    } else {
        $body['included_segments'] = ['Total Subscriptions'];
    }

    $auth = str_starts_with($key, 'os_v2_') ? "Key $key" : "Basic $key";
    $ch = curl_init('https://api.onesignal.com/notifications?c=push');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_TIMEOUT        => 20,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json; charset=utf-8', "Authorization: $auth"],
        CURLOPT_POSTFIELDS     => json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    ]);
    $res  = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $j = json_decode((string) $res, true);
    $ok = $code >= 200 && $code < 300 && empty($j['errors']);
    $info = $ok ? ('sent, id ' . ($j['id'] ?? '?')) : ("HTTP $code " . mb_substr((string) $res, 0, 200));
    news_log_push($heading, $message, $cat, $ok, $info);
    return [$ok, $info];
}

function news_log_push(string $h, string $m, string $cat, bool $ok, string $info): void {
    $log = news_read('pushlog', []);
    array_unshift($log, ['at' => time(), 'heading' => $h, 'message' => $m, 'cat' => $cat, 'ok' => $ok, 'info' => $info]);
    news_write('pushlog', array_slice($log, 0, 60));
}

function news_pushes_today(): int {
    $since = strtotime('today', time() + 19800) - 19800; // midnight IST
    $n = 0;
    foreach (news_read('pushlog', []) as $p) if ($p['at'] >= $since && $p['ok'] && str_starts_with($p['heading'], '🆕')) $n++;
    return $n;
}

/* ── the hourly run ───────────────────────────────────────── */
function news_run(bool $allowPush = true): array {
    return news_locked(function () use ($allowPush) {
        $store = news_read('news', ['items' => []]);
        $items = $store['items'];
        $known = [];
        $srcSeen = [];
        foreach ($items as $it) { $known[$it['id']] = true; $srcSeen[$it['src']] = true; }
        $deleted = array_flip(news_read('deleted', []));

        $now = time();
        $report = [];
        $fresh = [];   // new, push-worthy items grouped by category
        foreach (SOURCES as $src) {
            $html = news_http_get($src['url']) ?? news_http_get($src['url']);
            if ($html === null) { $report[$src['id']] = 'fetch failed'; continue; }
            $found = news_extract($html, $src);
            $new = [];
            foreach ($found as $i => [$title, $url]) {
                $id = news_id($src['id'], $title);
                if (isset($known[$id]) || isset($deleted[$id])) continue;
                $new[] = ['id' => $id, 'title' => $title, 'url' => $url, 'src' => $src['id'], 'srcName' => $src['name'],
                          'cat' => $src['cat'], 'at' => $now, 'ord' => $i, 'manual' => false];
                $known[$id] = true;
            }
            // First time we see a source (or a page redesign) = existing backlog, not news.
            $seed = !isset($srcSeen[$src['id']]) || count($new) > FLOOD_LIMIT;
            foreach ($new as &$n) { $n['seed'] = $seed; } unset($n);
            $items = array_merge($new, $items);
            if (!$seed) foreach ($new as $n) $fresh[$n['cat']][] = $n;
            $report[$src['id']] = count($found) . ' found, ' . count($new) . ' new' . ($seed ? ' (baseline)' : '');
        }

        // prune
        $minAt = $now - MAX_AGE_DAYS * 86400;
        $items = array_values(array_filter($items, fn($it) => $it['at'] >= $minAt || !empty($it['manual'])));
        usort($items, fn($a, $b) => [$b['at'], $a['ord'] ?? 0] <=> [$a['at'], $b['ord'] ?? 0]);
        $items = array_slice($items, 0, MAX_ITEMS);
        news_write('news', ['updated' => $now, 'items' => $items, 'report' => $report]);

        // push: one notification per category with new items, capped per day
        $pushed = [];
        if ($allowPush) {
            $budget = MAX_AUTO_PUSH_PER_DAY - news_pushes_today();
            foreach ($fresh as $cat => $list) {
                if ($budget <= 0) { $pushed[$cat] = 'skipped (daily limit)'; continue; }
                $first = $list[0];
                $heading = '🆕 ' . $first['srcName'] . (count($list) > 1 ? ' + ' . (count($list) - 1) . ' more' : '') . ' — new update';
                $url = SITE_URL . '/government-jobs/?cat=' . $cat . '&utm_source=push#latest';
                [$ok, $info] = news_push($heading, $first['title'], $url, $cat);
                $pushed[$cat] = $info;
                if ($ok) $budget--;
            }
        }
        return ['updated' => date('c', $now), 'sources' => $report, 'new' => array_sum(array_map('count', $fresh)), 'push' => $pushed];
    });
}

/** Public view of the feed. */
function news_public(): array {
    $store = news_read('news', ['items' => [], 'updated' => 0]);
    $out = [];
    foreach (array_slice($store['items'], 0, 150) as $it) {
        $out[] = ['id' => $it['id'], 'title' => $it['title'], 'url' => $it['url'], 'src' => $it['srcName'],
                  'cat' => $it['cat'], 'at' => $it['at'], 'isNew' => empty($it['seed'])];
    }
    return ['updated' => $store['updated'] ?? 0, 'categories' => CATEGORIES, 'items' => $out];
}
