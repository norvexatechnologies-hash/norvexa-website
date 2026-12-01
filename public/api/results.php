<?php
// HR dashboard for the hiring assessments. Sign in with a one-time link emailed to assess_to (or the admin password, if set in config.php).
//   /api/results.php            ranked list with the Go / Review / Don't proceed verdict (filter with ?role=seo&level=intern&verdict=go)
//   /api/results.php?id=…       one candidate's full answers
//   /api/results.php?csv=1      download everything as CSV (opens in Excel / Google Sheets)
define('NX_ASSESS', 1);
$cfg  = require __DIR__ . '/config.php';
$bank = require __DIR__ . '/assessment-bank.php';
require __DIR__ . '/assessment-lib.php';
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

/* ---------- sign-in: one-time link emailed to the HR inbox (no server setup needed), or assess_admin_password if set */
$pw = (string)($cfg['assess_admin_password'] ?? '');
$inbox = $cfg['assess_to'] ?? $cfg['to'];
$self = rtrim($cfg['site_url'] ?? 'https://www.norvexatechnologies.com', '/') . '/api/results.php';
$authFile = dirname(nx_dir()) . '/assess_auth.json';
$auth = nx_read($authFile) ?? ['links' => [], 'sessions' => []];
$now = time();
foreach (['links', 'sessions'] as $k) $auth[$k] = array_filter((array)$auth[$k], fn($exp) => $exp > $now);
$h = fn($t) => hash('sha256', (string)$t);
$next = preg_replace('/[^a-f0-9]/', '', (string)($_REQUEST['next'] ?? $_GET['id'] ?? ''));
$startSession = function () use (&$auth, $authFile, $h, $now, $next) {
  $sid = bin2hex(random_bytes(24));
  $auth['sessions'][$h($sid)] = $now + 7 * 86400;
  nx_write($authFile, $auth);
  setcookie('nx_hr', $sid, ['expires' => $now + 7 * 86400, 'path' => '/api/', 'secure' => !empty($_SERVER['HTTPS']), 'httponly' => true, 'samesite' => 'Lax']);
  header('Location: results.php' . ($next ? '?id=' . $next : '')); exit;
};
$page = function (string $body, int $code = 200) {
  http_response_code($code); header('Content-Type: text/html; charset=UTF-8');
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Results sign-in · Norvexa</title>'
    . '<style>:root{--bg:#f7f9fd;--s:#fff;--ink:#0a1230;--mut:#5d6886;--line:#e2e8f3}@media (prefers-color-scheme:dark){:root{--bg:#0b1020;--s:#121a30;--ink:#e8edf8;--mut:#9aa6c4;--line:#24304d}}'
    . 'body{margin:0;font:15px/1.5 Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink)}.c{max-width:420px;margin:12vh auto;padding:28px;background:var(--s);border:1px solid var(--line);border-radius:16px}'
    . 'h1{font-size:20px;margin:0 0 8px}p{color:var(--mut)}button,input{font:inherit;width:100%;box-sizing:border-box;padding:11px 14px;border-radius:10px;margin-top:8px}input{border:1px solid var(--line);background:var(--bg);color:var(--ink)}'
    . 'button{border:0;background:var(--ink);color:var(--bg);font-weight:600;cursor:pointer}hr{border:0;border-top:1px solid var(--line);margin:20px 0}</style></head><body><div class="c">' . $body . '</div></body></html>';
  exit;
};
$mask = preg_replace('/^(.).*(@.*)$/', '$1•••$2', $inbox);

if (isset($_GET['logout'])) { unset($auth['sessions'][$h($_COOKIE['nx_hr'] ?? '')]); nx_write($authFile, $auth); setcookie('nx_hr', '', ['expires' => 1, 'path' => '/api/']); header('Location: results.php'); exit; }
$authed = isset($_COOKIE['nx_hr']) && isset($auth['sessions'][$h($_COOKIE['nx_hr'])]);
if (!$authed) {
  if (isset($_GET['login'])) {
    $k = $h($_GET['login']);
    if (isset($auth['links'][$k])) { unset($auth['links'][$k]); $startSession(); }
    $page('<h1>Link expired</h1><p>This sign-in link has expired or was already used. Links work once, for 20 minutes.</p><a href="results.php">Get a new link</a>', 403);
  }
  if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['pw']) && $pw !== '' && hash_equals($pw, (string)$_POST['pw'])) $startSession();
  if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send'])) {
    if (!nx_rate_ok('hrlink', 5)) $page('<h1>Too many requests</h1><p>Please wait an hour and try again.</p>', 429);
    $tok = bin2hex(random_bytes(24));
    $auth['links'][$h($tok)] = $now + 20 * 60;
    nx_write($authFile, $auth);
    nx_mail($cfg, $inbox, 'Sign-in link: assessment results', "Open this link to view the candidate assessment results (valid for 20 minutes, works once):\n\n{$self}?login={$tok}" . ($next ? "&next={$next}" : '') . "\n\nIf you did not request this, ignore this email.");
    $page("<h1>Check your inbox</h1><p>We sent a sign-in link to <b>{$mask}</b>. It works once and expires in 20 minutes. Check spam if you don't see it.</p>");
  }
  $pwForm = $pw !== '' ? '<hr><form method="post"><input type="hidden" name="next" value="' . $next . '"><input type="password" name="pw" placeholder="Or enter the admin password" autocomplete="current-password" required><button>Sign in</button></form>' : '';
  $page("<h1>Assessment results</h1><p>Sign in with a one-time link sent to the HR inbox <b>{$mask}</b>.</p><form method=\"post\"><input type=\"hidden\" name=\"next\" value=\"{$next}\"><button name=\"send\" value=\"1\">Email me a sign-in link</button></form>" . (isset($_POST['pw']) ? '<p style="color:#b91c1c">Wrong password.</p>' : '') . $pwForm, 401);
}


/* ---------- HR decision (shortlist / hold / reject) on one candidate */
$csrf = hash('sha256', ($_COOKIE['nx_hr'] ?? '') . '|csrf');
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['hr'])) {
  if (!hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) { http_response_code(403); exit('Invalid form. Go back and reload the page.'); }
  $id = preg_replace('/[^a-f0-9]/', '', (string)($_POST['id'] ?? ''));
  $f = nx_dir() . '/' . $id . '.json';
  if ($id !== '' && ($r = nx_read($f))) {
    $d = (string)$_POST['hr'];
    if (isset(NX_HR[$d])) $r['hr'] = ['decision' => $d, 'note' => trim(mb_substr(strip_tags((string)($_POST['note'] ?? '')), 0, 1000)), 'at' => time()];
    elseif ($d === 'clear') unset($r['hr']);
    nx_write($f, $r);
  }
  header('Location: results.php?id=' . $id . '&saved=1'); exit;
}

/* ---------- data: every submitted record gets a fresh verdict (records from before roles existed are Digital Marketing) */
$rows = [];
foreach (nx_all() as $r) {
  if (empty($r['submitted']) && !isset($_GET['all'])) continue;
  if (!empty($r['submitted'])) { $r['scores']['overall'] = $r['scores']['overall'] ?? null; $r['verdict'] = nx_verdict($bank, $r); }
  $rows[] = $r;
}
$vOrder = ['go' => 0, 'review' => 1, 'no' => 2];
$rank = fn($r) => $r['scores']['overall'] ?? ($r['scores']['mcq_pct'] ?? -1);
usort($rows, fn($a, $b) => [($vOrder[$a['verdict']['code'] ?? ''] ?? 3), -$rank($a)] <=> [($vOrder[$b['verdict']['code'] ?? ''] ?? 3), -$rank($b)]);
$fRole = $_GET['role'] ?? ''; $fLevel = $_GET['level'] ?? ''; $fV = $_GET['verdict'] ?? ''; $fHr = $_GET['hr'] ?? '';
if (isset($bank['roles'][$fRole])) $rows = array_values(array_filter($rows, fn($r) => nx_role($r) === $fRole));
if (isset($bank['level_labels'][$fLevel])) $rows = array_values(array_filter($rows, fn($r) => nx_level($r) === $fLevel));
if (isset(NX_VERDICT[$fV])) $rows = array_values(array_filter($rows, fn($r) => ($r['verdict']['code'] ?? '') === $fV));
if ($fHr === 'pending') $rows = array_values(array_filter($rows, fn($r) => empty($r['hr'])));
elseif (isset(NX_HR[$fHr])) $rows = array_values(array_filter($rows, fn($r) => ($r['hr']['decision'] ?? '') === $fHr));
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES);

/* ---------- CSV export */
if (isset($_GET['csv'])) {
  header('Content-Type: text/csv; charset=UTF-8');
  header('Content-Disposition: attachment; filename="assessment-results-' . date('Y-m-d') . '.csv"');
  $o = fopen('php://output', 'w');
  fputcsv($o, ['submitted', 'name', 'email', 'phone', 'city', 'role', 'level', 'years', 'current_role', 'linkedin', 'portfolio', 'verdict', 'verdict_reasons', 'hr_decision', 'hr_note', 'overall', 'mcq_pct', 'tasks_answered', 'task_avg', 'tools_pct', 'skill_1', 'skill_2', 'skill_3', 'ai_recommendation', 'ai_summary', 'minutes', 'late', 'tab_switches', 'ref']);
  foreach ($rows as $r) {
    $ai = $r['ai'] ?? []; $ts = array_column($ai['tasks'] ?? [], 'score'); $dm = nx_dims($r); $v = $r['verdict'] ?? null;
    fputcsv($o, [!empty($r['submitted']) ? date('Y-m-d H:i', $r['submitted']) : 'not submitted', $r['name'], $r['email'], $r['phone'], $r['city'] ?? '',
      nx_role_bank($bank, $r)['label'], $bank['level_labels'][nx_level($r)] ?? nx_level($r), $r['years'], $r['current_role'], $r['linkedin'], $r['portfolio'],
      $v['label'] ?? '', $v ? implode(' | ', $v['reasons']) : '', NX_HR[$r['hr']['decision'] ?? ''] ?? '', $r['hr']['note'] ?? '',
      $r['scores']['overall'] ?? '', $r['scores']['mcq_pct'] ?? '', $v ? "{$v['tasks_done']}/{$v['tasks_total']}" : '', $ts ? round(array_sum($ts) / count($ts), 1) : '', $r['scores']['tools_pct'] ?? '',
      isset($dm[0]) ? "{$dm[0][0]} {$dm[0][1]}" : '', isset($dm[1]) ? "{$dm[1][0]} {$dm[1][1]}" : '', isset($dm[2]) ? "{$dm[2][0]} {$dm[2][1]}" : '',
      NX_REC[$ai['recommendation'] ?? ''] ?? '', $ai['summary'] ?? '', $r['minutes_taken'] ?? '', !empty($r['late']) ? 'yes' : '', $r['integrity']['tab_switches'] ?? '', $r['ref'] ?? '']);
  }
  exit;
}

header('Content-Type: text/html; charset=UTF-8');
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Assessment results · Norvexa</title>
<style>
:root{--bg:#f7f9fd;--s:#fff;--ink:#0a1230;--mut:#5d6886;--line:#e2e8f3;--blue:#1d4ed8;--g:#047857;--gbg:#ecfdf5;--a:#b45309;--abg:#fffbeb;--r:#b91c1c;--rbg:#fef2f2}
@media (prefers-color-scheme:dark){:root{--bg:#0b1020;--s:#121a30;--ink:#e8edf8;--mut:#9aa6c4;--line:#24304d;--blue:#7aa2ff;--g:#34d399;--gbg:#0f2a22;--a:#fbbf24;--abg:#2a2210;--r:#f87171;--rbg:#2c1416}}
*{box-sizing:border-box}body{margin:0;font:15px/1.5 Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink)}
.w{max-width:1240px;margin:0 auto;padding:24px 16px}h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:28px 0 10px}
a{color:var(--blue)}.mut{color:var(--mut)}.bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
.bar b{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);margin-right:4px}
.bar a{padding:5px 12px;border:1px solid var(--line);border-radius:999px;text-decoration:none;color:var(--ink);background:var(--s);font-size:14px}.bar a.on{background:var(--ink);color:var(--bg)}
.tw{overflow-x:auto;background:var(--s);border:1px solid var(--line);border-radius:14px;margin-top:14px}
table{border-collapse:collapse;width:100%;min-width:980px}th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--mut)}
tr:last-child td{border-bottom:0}.n{font-variant-numeric:tabular-nums;text-align:right}
.pill{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}.v-go{background:var(--gbg);color:var(--g)}.v-review{background:var(--abg);color:var(--a)}.v-no{background:var(--rbg);color:var(--r)}
.hr-shortlist{background:var(--gbg);color:var(--g)}.hr-hold{background:var(--abg);color:var(--a)}.hr-reject{background:var(--rbg);color:var(--r)}
.card{background:var(--s);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin-bottom:12px}
.verdict{border-width:2px}.verdict.go{border-color:var(--g)}.verdict.review{border-color:var(--a)}.verdict.no{border-color:var(--r)}
.verdict h2{margin:0 0 6px;font-size:22px}.verdict.go h2{color:var(--g)}.verdict.review h2{color:var(--a)}.verdict.no h2{color:var(--r)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.kpi b{display:block;font-size:24px}
pre{white-space:pre-wrap;font:inherit;margin:8px 0 0}.ok{color:var(--g)}.bad{color:var(--r)}
.dec{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}.dec button{font:inherit;font-weight:600;padding:8px 16px;border-radius:10px;border:1px solid var(--line);cursor:pointer;background:var(--s);color:var(--ink)}
.dec .b-shortlist{background:var(--g);border-color:var(--g);color:#fff}.dec .b-hold{background:var(--abg);color:var(--a)}.dec .b-reject{background:var(--rbg);color:var(--r)}
textarea{width:100%;font:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
.stats{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.stats .card{margin:0;padding:10px 16px;min-width:130px}.stats b{font-size:22px;display:block}
</style></head><body><div class="w">
<?php
$vpill = fn($r) => isset($r['verdict']) ? '<span class="pill v-' . $r['verdict']['code'] . '">' . $e($r['verdict']['label']) . '</span>' : '<span class="mut">in progress</span>';
$hpill = fn($r) => !empty($r['hr']) ? '<span class="pill hr-' . $r['hr']['decision'] . '">' . NX_HR[$r['hr']['decision']] . '</span>' : '<span class="mut">To decide</span>';
$qs = function (array $set) use ($fRole, $fLevel, $fV, $fHr) {
  $q = array_filter(array_merge(['role' => $fRole, 'level' => $fLevel, 'verdict' => $fV, 'hr' => $fHr], $set), fn($v) => $v !== '' && $v !== null);
  return '?' . http_build_query($q);
};

/* ---------- one candidate */
if (isset($_GET['id'])) {
  $id = preg_replace('/[^a-f0-9]/', '', (string)$_GET['id']);
  $r = nx_read(nx_dir() . '/' . $id . '.json');
  if (!$r) { echo '<p>Not found. <a href="?">Back</a></p></div></body></html>'; exit; }
  $R = nx_role_bank($bank, $r);
  $s = $r['scores'] ?? []; $ai = $r['ai'] ?? null; $byId = array_column($R['mcq'], null, 'id');
  $tScore = $ai ? array_column($ai['tasks'], null, 'id') : [];
  echo '<p><a href="?">← All candidates</a></p><h1>' . $e($r['name']) . '</h1>';
  echo '<p class="mut"><b>' . $e(nx_label($bank, $r)) . '</b>' . ($r['years'] !== '' ? ' · ' . $e($r['years']) . ' yrs' : '') . ' · <a href="mailto:' . $e($r['email']) . '">' . $e($r['email']) . '</a> · ' . $e($r['phone']) . (!empty($r['city']) ? ' · ' . $e($r['city']) : '') . '</p>';
  echo '<p>' . ($r['current_role'] ? $e($r['current_role']) . ' · ' : '') . ($r['linkedin'] ? '<a href="' . $e($r['linkedin']) . '" rel="noopener noreferrer" target="_blank">LinkedIn</a> · ' : '') . ($r['portfolio'] ? '<a href="' . $e($r['portfolio']) . '" rel="noopener noreferrer" target="_blank">Portfolio</a>' : '') . '</p>';
  if (empty($r['submitted'])) { echo '<div class="card">Started ' . date('d M Y H:i', $r['started']) . ', not submitted yet.</div></div></body></html>'; exit; }
  $s['overall'] = $s['overall'] ?? null; $r['scores'] = $s;
  $v = nx_verdict($bank, $r);

  echo '<div class="card verdict ' . $v['code'] . '"><h2>' . $e($v['long']) . '</h2><ul>';
  foreach ($v['reasons'] as $why) echo '<li>' . $e($why) . '</li>';
  echo '</ul><p class="mut" style="margin:4px 0 0">' . ($v['basis'] === 'ai' ? 'Based on the AI review of the practical answers plus the quiz.' : 'Provisional: based on the quiz score and how fully the tasks were answered. Read the practical answers below.') . '</p></div>';

  echo '<div class="card"><b>HR decision</b> ' . (!empty($r['hr']) ? '· currently <span class="pill hr-' . $r['hr']['decision'] . '">' . NX_HR[$r['hr']['decision']] . '</span> <span class="mut">(' . date('d M Y H:i', $r['hr']['at']) . ')</span>' : '· not decided yet') . (isset($_GET['saved']) ? ' <span class="ok">✓ Saved</span>' : '')
    . '<form method="post"><input type="hidden" name="csrf" value="' . $csrf . '"><input type="hidden" name="id" value="' . $e($r['id']) . '">'
    . '<textarea name="note" rows="2" placeholder="Note for the team (optional), e.g. interview slot, salary expectation…" style="margin-top:10px">' . $e($r['hr']['note'] ?? '') . '</textarea>'
    . '<div class="dec"><button name="hr" value="shortlist" class="b-shortlist">✓ Shortlist for interview</button><button name="hr" value="hold" class="b-hold">On hold</button><button name="hr" value="reject" class="b-reject">✕ Reject</button>'
    . (!empty($r['hr']) ? '<button name="hr" value="clear">Clear decision</button>' : '') . '</div></form></div>';

  echo '<div class="kpis">';
  $k = [['Overall', $s['overall'] !== null ? $s['overall'] . '/100' : 'Not auto-graded'], ['Quiz', "{$s['mcq_correct']}/{$s['mcq_total']} ({$s['mcq_pct']}%)"], ['Tasks answered', "{$v['tasks_done']}/{$v['tasks_total']}"]];
  foreach (nx_dims($r) as [$dn, $dv]) $k[] = [$dn, $dv . '/10'];
  $k[] = ['Time', $r['minutes_taken'] . ' min' . ($r['late'] ? ' (late)' : '')]; $k[] = ['Tab switches', $r['integrity']['tab_switches']];
  foreach ($k as [$kk, $vv]) echo '<div class="card kpi"><span class="mut">' . $e($kk) . '</span><b>' . $e($vv) . '</b></div>';
  echo '</div>';
  if ($ai) {
    echo '<div class="card"><b>AI review</b><p>' . $e($ai['summary']) . '</p>' . ($ai['red_flags'] !== '' ? '<p class="bad">Red flags: ' . $e($ai['red_flags']) . '</p>' : '') . '<b>Ask in the interview</b><ul>';
    foreach ($ai['interview_questions'] as $q) echo '<li>' . $e($q) . '</li>';
    echo '</ul></div>';
  }
  echo '<h2>Practical tasks</h2>';
  foreach (nx_tasks($bank, $r) as $t) {
    $g = $tScore[$t['id']] ?? null; $ans = (string)($r['answers']['tasks'][$t['id']] ?? '');
    echo '<div class="card"><b>' . $e($t['title']) . '</b>' . ($g ? ' · <b>' . $g['score'] . '/10</b>' : '') . ' <span class="mut">· ' . str_word_count($ans) . ' words' . (!empty($r['integrity']['pastes'][$t['id']]) ? ' · pasted ' . (int)$r['integrity']['pastes'][$t['id']] . '×' : '') . '</span>'
      . '<p class="mut">' . nl2br($e($t['q'])) . '</p><pre>' . preg_replace('~(https?://[^\s<]+)~', '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>', $e($ans !== '' ? $ans : '(blank)')) . '</pre>'
      . ($g ? '<p><span class="ok">+ ' . $e($g['strengths']) . '</span><br><span class="bad">– ' . $e($g['gaps']) . '</span></p>' : '<details class="mut" style="margin-top:8px"><summary>What a good answer includes</summary><p>' . $e($t['rubric']) . '</p></details>') . '</div>';
  }
  echo '<h2>Tools (self-rated)</h2><div class="card">';
  $lv = ['Never', 'Basic', 'Regular', 'Advanced'];
  foreach ($r['answers']['tools'] as $tool => $tv) echo $e($tool) . ': <b>' . $lv[$tv] . '</b><br>';
  echo '</div><h2>Quiz answers</h2><div class="card">';
  foreach ($r['answers']['mcq'] as $qid => $a) {
    if (!isset($byId[$qid])) continue;
    echo '<p>' . ($a['ok'] ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') . $e($byId[$qid]['q']) . '<br><span class="mut">Answered: ' . $e($byId[$qid]['o'][$a['a']] ?? '(none)') . ($a['ok'] ? '' : ' · Correct: ' . $e($byId[$qid]['o'][$byId[$qid]['a']])) . '</span></p>';
  }
  echo '</div></div></body></html>'; exit;
}

/* ---------- ranked list */
$all = array_filter($rows, fn($r) => !empty($r['submitted']));
$cnt = fn($c) => count(array_filter($all, fn($r) => ($r['verdict']['code'] ?? '') === $c));
echo '<p style="float:right"><a href="?logout=1">Sign out</a></p><h1>Hiring assessment results</h1><p class="mut">Sorted by verdict, then score. Open a candidate to read their answers and mark them Shortlisted, On hold or Rejected.</p>';
echo '<div class="stats"><div class="card"><span class="mut">Shown</span><b>' . count($all) . '</b></div><div class="card"><span class="ok">Go ahead</span><b>' . $cnt('go') . '</b></div><div class="card"><span style="color:var(--a)">Review</span><b>' . $cnt('review') . '</b></div><div class="card"><span class="bad">Don\'t proceed</span><b>' . $cnt('no') . '</b></div><div class="card"><span class="mut">Awaiting HR</span><b>' . count(array_filter($all, fn($r) => empty($r['hr']))) . '</b></div></div>';
echo '<div class="bar"><b>Role</b><a href="' . $qs(['role' => '', 'level' => '']) . '" class="' . ($fRole === '' ? 'on' : '') . '">All</a>';
foreach ($bank['roles'] as $k => $R) echo '<a href="' . $qs(['role' => $k, 'level' => '']) . '" class="' . ($fRole === $k ? 'on' : '') . '">' . $e($R['label']) . '</a>';
echo '</div>';
if (isset($bank['roles'][$fRole]) && count($bank['roles'][$fRole]['levels']) > 1) {
  echo '<div class="bar"><b>Level</b><a href="' . $qs(['level' => '']) . '" class="' . ($fLevel === '' ? 'on' : '') . '">All</a>';
  foreach ($bank['roles'][$fRole]['levels'] as $k => $_) echo '<a href="' . $qs(['level' => $k]) . '" class="' . ($fLevel === $k ? 'on' : '') . '">' . $e($bank['level_labels'][$k]) . '</a>';
  echo '</div>';
}
echo '<div class="bar"><b>Verdict</b><a href="' . $qs(['verdict' => '']) . '" class="' . ($fV === '' ? 'on' : '') . '">All</a>';
foreach (NX_VERDICT as $k => $vv) echo '<a href="' . $qs(['verdict' => $k]) . '" class="' . ($fV === $k ? 'on' : '') . '">' . $e($vv['label']) . '</a>';
echo '<b style="margin-left:12px">HR</b><a href="' . $qs(['hr' => '']) . '" class="' . ($fHr === '' ? 'on' : '') . '">All</a><a href="' . $qs(['hr' => 'pending']) . '" class="' . ($fHr === 'pending' ? 'on' : '') . '">To decide</a>';
foreach (NX_HR as $k => $vv) echo '<a href="' . $qs(['hr' => $k]) . '" class="' . ($fHr === $k ? 'on' : '') . '">' . $e($vv) . '</a>';
echo '<a href="' . $qs(['csv' => 1]) . '" style="margin-left:auto">⬇ Download CSV</a></div>';
echo '<div class="tw"><table><thead><tr><th>#</th><th>Candidate</th><th>Role · level</th><th>Verdict</th><th class="n">Overall</th><th class="n">Quiz</th><th class="n">Tasks</th><th>HR decision</th><th class="n">Min</th><th class="n">Tabs</th><th>Submitted</th></tr></thead><tbody>';
foreach ($rows as $i => $r) {
  $v = $r['verdict'] ?? null;
  echo '<tr><td class="n">' . ($i + 1) . '</td><td><a href="?id=' . $e($r['id']) . '"><b>' . $e($r['name']) . '</b></a><br><span class="mut">' . $e($r['email']) . '</span></td>'
    . '<td>' . $e(nx_role_bank($bank, $r)['label']) . '<br><span class="mut">' . $e($bank['level_labels'][nx_level($r)] ?? nx_level($r)) . '</span></td>'
    . '<td>' . $vpill($r) . '</td><td class="n"><b>' . $e($r['scores']['overall'] ?? '–') . '</b></td><td class="n">' . $e(isset($r['scores']['mcq_pct']) ? $r['scores']['mcq_pct'] . '%' : '–') . '</td>'
    . '<td class="n">' . ($v ? "{$v['tasks_done']}/{$v['tasks_total']}" : '–') . '</td><td>' . $hpill($r) . '</td>'
    . '<td class="n">' . $e($r['minutes_taken'] ?? '') . (!empty($r['late']) ? ' <span class="bad">late</span>' : '') . '</td><td class="n">' . $e($r['integrity']['tab_switches'] ?? '') . '</td>'
    . '<td class="mut">' . (!empty($r['submitted']) ? date('d M H:i', $r['submitted']) : 'in progress') . '</td></tr>';
}
if (!$rows) echo '<tr><td colspan="11" class="mut">No submissions match these filters.</td></tr>';
echo '</tbody></table></div><p class="mut" style="margin-top:12px"><a href="' . $qs(['all' => 1]) . '">Include candidates who started but did not submit</a></p></div></body></html>';
