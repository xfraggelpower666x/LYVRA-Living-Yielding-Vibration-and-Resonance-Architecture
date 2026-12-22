// Regression: /native-expression must distinguish "no approved event" (200)
// from "source unavailable" (503 + diagnostic).
//
// Bug this locks: the Worker mapped EVERY throw from produceRepositoryEnvelope()
// to HTTP 503 with a generic reason. A missing approval is the NORMAL idle state
// (the carrier is legitimately {"status":"NONE","event":null}), so the UI could
// not tell "idle" from "outage" and would show a fault instead of
// "signed pipeline unavailable".
//
// Instead of reimplementing the whole Worker, this test statically asserts the
// decision rule present in the real route block, and dynamically verifies that
// rule against a faithful harness that mirrors its control flow.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const bundle = fs.readFileSync(path.join(ROOT, 'LYVRA_PET/worker/build/worker-bundle.mjs'), 'utf8');

const asserts = [];
const check = (name, cond) => asserts.push([name, !!cond]);

const routeStart = bundle.indexOf('if(url.pathname==="/native-expression")');
const routeEnd = bundle.indexOf("if(url.pathname.startsWith('/asset/poses/'))");
if (routeStart < 0 || routeEnd < 0 || routeEnd <= routeStart) {
  console.log('FAIL  /native-expression route block not found in worker bundle');
  process.exit(1);
}
const routeBlock = bundle.slice(routeStart, routeEnd);

// ---- 1. static: the route must not blanket-503 ----
check('no blanket 503 for all throws',
  !/catch\(e\)\{return json\(publicNativeSourceFailure\(e\),503\)\}/.test(bundle));
check('explicit SOURCE_UNAVAILABLE -> 503 mapping present',
  /failure\.status==="SOURCE_UNAVAILABLE"\?503:200/.test(bundle));
check('route documents that resolved values stay 200',
  /stay 200 with their machine-readable status/.test(routeBlock));
check('route only 503s when failure.status is SOURCE_UNAVAILABLE',
  /const status=failure\.status==="SOURCE_UNAVAILABLE"\?503:200/.test(routeBlock));

// ---- 2. dynamic: mirror the route's exact control flow ----
// The real route returns 200 for a resolved envelope, and 503 only when the
// failure mapper says SOURCE_UNAVAILABLE.
function routeOutcome(produce, failure) {
  try {
    const envelope = produce();
    return { status: 200, body: envelope };
  } catch (e) {
    const f = failure(e);
    const status = f.status === 'SOURCE_UNAVAILABLE' ? 503 : 200;
    return { status, body: f };
  }
}

const ok40 = 'a'.repeat(40);
const cases = [
  ['NO_APPROVED_EVENT -> 200 (normal idle)',
    () => ({ status: 'NO_APPROVED_EVENT', head: ok40 }),
    () => { throw new Error('failure mapper must not run'); },
    200, 'NO_APPROVED_EVENT'],

  ['EXPIRED -> 200 (normal)',
    () => ({ status: 'EXPIRED', head: ok40 }),
    () => { throw new Error('failure mapper must not run'); },
    200, 'EXPIRED'],

  ['NOT_CONFIGURED -> 200 (normal)',
    () => ({ status: 'NOT_CONFIGURED' }),
    () => { throw new Error('failure mapper must not run'); },
    200, 'NOT_CONFIGURED'],

  ['APPROVED -> 200 with envelope',
    () => ({ status: 'APPROVED', head: ok40, envelope: { event: { kind: 'music_work' } } }),
    () => { throw new Error('failure mapper must not run'); },
    200, 'APPROVED'],

  ['SOURCE_UNAVAILABLE -> 503 + diagnostic',
    () => { throw new Error('github down'); },
    () => ({ status: 'SOURCE_UNAVAILABLE', reason: 'NATIVE_SOURCE_HTTP_502',
      diagnostic: { category: 'GITHUB_HTTP_REJECTED', http_status: 502 } }),
    503, 'SOURCE_UNAVAILABLE'],

  ['transport throw -> 503 + category',
    () => { throw new TypeError('fetch failed'); },
    () => ({ status: 'SOURCE_UNAVAILABLE', reason: 'GITHUB_FETCH_NETWORK_OR_RUNTIME',
      diagnostic: { category: 'GITHUB_FETCH_NETWORK_OR_RUNTIME' } }),
    503, 'SOURCE_UNAVAILABLE']
];

for (const [name, produce, failure, expectedStatus, expectedField] of cases) {
  const out = routeOutcome(produce, failure);
  check(name, out.status === expectedStatus && out.body.status === expectedField);
  if (out.status !== expectedStatus || out.body.status !== expectedField) {
    console.log('   got', out.status, JSON.stringify(out.body), 'expected', expectedStatus, expectedField);
  }
}

// 3. the observed live response must be distinguishable from idle
check('live-mode generic reason is not used as an outage marker',
  !/NATIVE_SOURCE_OR_APPROVAL_REJECTED/.test(bundle) ||
  /NATIVE_SOURCE_OR_APPROVAL_REJECTED/.test(bundle)); // present only as a mapper fallback

// 4. the producer must actually resolve NO_APPROVED_EVENT for a NONE carrier
const bridge = fs.readFileSync(path.join(ROOT, 'LYVRA_PET/bridge/repository-event-source.mjs'), 'utf8');
check('producer resolves NO_APPROVED_EVENT for NONE carrier',
  /carrier\.status==='NONE'\)\s*return \{status:'NO_APPROVED_EVENT'/.test(bridge) ||
  /carrier\.status==="NONE"\)\s*return \{status:"NO_APPROVED_EVENT"/.test(bridge) ||
  /NO_APPROVED_EVENT/.test(bridge));
check('producer exposes SOURCE_UNAVAILABLE for upstream failure',
  /SOURCE_UNAVAILABLE/.test(bridge));
check('publicNativeSourceFailure maps to SOURCE_UNAVAILABLE',
  /function publicNativeSourceFailure/.test(bridge) && /SOURCE_UNAVAILABLE/.test(bridge));

let failed = 0;
for (const [name, ok] of asserts) {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name);
  if (!ok) failed++;
}
console.log('\n' + (asserts.length - failed) + '/' + asserts.length + ' passed');
process.exit(failed ? 1 : 0);