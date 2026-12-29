/* ============================================================
   TOFFEETOWNS · scripts/check-app.mjs
   Automated health, chunk, content & API security smoke test.
   Run anytime with:  npm run check
   ============================================================ */
const BASE = process.env.CHECK_URL || 'http://localhost:3000';

const ROUTES = [
  { path: '/', marker: 'toffeetowns' },
  { path: '/welcome', marker: 'tf-wl-shell' },
  { path: '/devs-desk', marker: 'tt-dd-page' },
  { path: '/town-bytes', marker: 'Town Duos' },
  { path: '/town-faction', marker: 'Town Faction' },
  { path: '/town-anecdotes', marker: 'Town Anecdotes' },
  { path: '/town-puzzles', marker: 'Town Twist' },
  { path: '/town-playhouse', marker: 'toffeetowns' },
  { path: '/town-treasury', marker: 'Treasury' },
  { path: '/town-newspaper', marker: 'toffeetowns' },
  { path: '/profile', marker: 'toffeetowns' },
  { path: '/terms', marker: 'Terms' },
  { path: '/privacy', marker: 'Privacy' },
];

const API_GUARDS = [
  { path: '/api/coins/claim-welcome', body: { uid: 'spoof-uid' }, allowed: [401, 403, 503] },
  { path: '/api/coins/spend', body: { uid: 'spoof-uid', productType: 'bytes', itemId: 'harbour-scouts' }, allowed: [401, 403, 503] },
  { path: '/api/coins/create-order', body: { uid: 'spoof-uid', packId: 'pro' }, allowed: [401, 403, 503] },
  { path: '/api/coins/webhook', body: { fake: true }, allowed: [400, 401, 403, 503] },
];

let failed = 0;

function pass(msg) { console.log(`  PASS  ${msg}`); }
function fail(msg) { failed += 1; console.error(`  FAIL  ${msg}`); }

console.log(`\nChecking ToffeeTowns at ${BASE} ...\n`);

// 1. Routes + real body content + no Next error marker
let homeHtml = '';
for (const r of ROUTES) {
  try {
    const res = await fetch(`${BASE}${r.path}`, { redirect: 'manual' });
    const html = await res.text();
    if (r.path === '/') homeHtml = html;
    const hasErr = /__next_error__|NEXT_HTTP_ERROR_FALLBACK|ModuleBuildError/i.test(html);
    if (res.status === 200 && html.length > 3000 && !hasErr && html.toLowerCase().includes(r.marker.toLowerCase())) {
      pass(`GET ${r.path} -> 200 (${Math.round(html.length / 1024)} KB)`);
    } else {
      fail(`GET ${r.path} -> ${res.status} (len=${html.length}, err=${hasErr}, marker=${html.toLowerCase().includes(r.marker.toLowerCase())})`);
    }
  } catch (err) {
    fail(`GET ${r.path} -> ${err.message}`);
  }
}

// 2. Client JS chunks (catches stale .next cache 404s!)
console.log('\nChecking client JS chunks ...');
const chunkMatches = [...new Set(homeHtml.match(/\/_next\/static\/chunks\/[^"]+\.js/g) || [])].slice(0, 6);
if (!chunkMatches.length) {
  fail('No client JS chunks found in / HTML');
} else {
  for (const chunk of chunkMatches) {
    try {
      const res = await fetch(`${BASE}${chunk}`);
      if (res.status === 200) pass(`CHUNK ${chunk} -> 200`);
      else fail(`CHUNK ${chunk} -> ${res.status} (stale .next cache?)`);
    } catch (err) {
      fail(`CHUNK ${chunk} -> ${err.message}`);
    }
  }
}

// 3. API security guards (no unauthenticated spoofed-UID access)
console.log('\nChecking API security guards ...');
for (const g of API_GUARDS) {
  try {
    const res = await fetch(`${BASE}${g.path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(g.body),
    });
    if (g.allowed.includes(res.status)) pass(`POST ${g.path} blocked -> ${res.status}`);
    else fail(`POST ${g.path} UNEXPECTED -> ${res.status} (expected ${g.allowed.join('/')})`);
  } catch (err) {
    fail(`POST ${g.path} -> ${err.message}`);
  }
}

console.log(failed === 0 ? '\nAll checks passed!\n' : `\n${failed} check(s) FAILED.\n`);
process.exit(failed === 0 ? 0 : 1);

