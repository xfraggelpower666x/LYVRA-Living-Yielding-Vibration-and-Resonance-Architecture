// Regression: /native-expression maps causes to distinct statuses.
// Extracts publicNativeSourceFailure from the worker bundle.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const src = fs.readFileSync(path.join(ROOT, 'LYVRA_PET/worker/build/worker-bundle.mjs'), 'utf8');

const start = src.indexOf('function publicNativeSourceFailure');
const end = src.indexOf('async function githubFailure');
if (start < 0 || end < 0) throw new Error('publicNativeSourceFailure not found');
const mapFailure = new Function(src.slice(start, end) + '\nreturn publicNativeSourceFailure;')();

const asserts = [];
function check(name, cond) { asserts.push([name, !!cond]); }

const cases = [
  ['GitHub 403', { message: 'NATIVE_SOURCE_HTTP_403', nativeDiagnostic: { category: 'GITHUB_PRIMARY_RATE_LIMIT' } }, 'SOURCE_UNAVAILABLE', '503'],
  ['GitHub 429', { message: 'NATIVE_SOURCE_HTTP_429', nativeDiagnostic: { category: 'GITHUB_RATE_LIMIT' } }, 'SOURCE_UNAVAILABLE', '503'],
  ['approval missing', { message: 'Native approval missing' }, 'NO_APPROVED_EVENT', '200'],
  ['invalid expression', { message: 'Invalid public expression' }, 'NO_APPROVED_EVENT', '200'],
  ['bad publication commit', { message: 'Dedicated native publication required' }, 'NO_APPROVED_EVENT', '200'],
  ['invalid HEAD', { message: 'Invalid native HEAD' }, 'SOURCE_UNAVAILABLE', '503'],
  ['transport error', { message: 'fetch failed' }, 'SOURCE_UNAVAILABLE', '503'],
  ['empty message', {}, 'SOURCE_UNAVAILABLE', '503']
];

for (const [label, err, status, code] of cases) {
  const r = mapFailure(err);
  check(label + ': status=' + status, r.status === status);
  check(label + ': category present', !!(r.diagnostic && r.diagnostic.category));
  if (status === 'NO_APPROVED_EVENT') {
    check(label + ': diagnostic.category=NO_SIGNABLE_APPROVAL', r.diagnostic && r.diagnostic.category === 'NO_SIGNABLE_APPROVAL');
  } else {
    check(label + ': HTTP ' + code, code === '503');
  }
}

// The handler must not hardcode 503 for every throw.
const handlerIdx = src.indexOf('pathname==="/native-expression"');
const handler = src.slice(handlerIdx, handlerIdx + 1600);
check('handler maps by failure.status', /failure\.status==="SOURCE_UNAVAILABLE"\?503:200/.test(handler));
check('handler no longer always 503', !/catch\(e\)\{return json\(publicNativeSourceFailure\(e\),503\);\}/.test(handler));

let failed = 0;
for (const [name, ok] of asserts) {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name);
  if (!ok) failed++;
}
console.log('\n' + (asserts.length - failed) + '/' + asserts.length + ' passed');
process.exit(failed ? 1 : 0);