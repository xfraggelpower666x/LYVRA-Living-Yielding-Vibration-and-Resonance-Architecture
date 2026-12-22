// Regression: dashboard plugin-version tiles read CURRENT_POINTER.json.
// Extracts the real v0.3.3 readback IIFE and runs it against stubbed DOM/fetch
// with the live pointer payloads.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const html = fs.readFileSync(path.join(ROOT, 'WEBLyvra/live/dist/dashboard/index.html'), 'utf8');

const asserts = [];
const check = (n, c) => asserts.push([n, !!c]);

// ---- extract the readback IIFE ----
const startMarker = 'v0.3.3: plugin versions';
const start = html.indexOf(startMarker);
const end = html.indexOf('v0.3.0: preserved motion');
if (start < 0 || end < 0 || end <= start) {
  console.log('FAIL  v0.3.3 readback block not found');
  process.exit(1);
}
const block = html.slice(start, end);
const iifeIdx = block.indexOf('(()=>{');
let jsBlock = iifeIdx >= 0 ? block.slice(iifeIdx) : block;
// The slice ends mid-comment (`/* v0.3.0: ...`); stop at the end of the IIFE.
const iifeEnd = jsBlock.indexOf('})();');
if (iifeEnd >= 0) jsBlock = jsBlock.slice(0, iifeEnd + 5);

// Real pointer payload from the repo at the audited HEAD (lyvra branch).
const REAL_POINTER = {
  status: 'CURRENT_PRODUCTIVE_VERIFIED',
  plugin_surfaces: {
    native_runtime_version: '0.1.94',
    account_plugin_version: '0.13.90'
  },
  current_original_release_binding_20261216: {
    native: { plugin_id: 'plugins_6ab3a345db308191b8ad7ef6311f8a29', version: '0.1.100',
      release_id: 'splugrel_6b21d9ff95c8819194d5d4a620b2028f' },
    alive: { plugin_id: 'plugin_06a4fc64dd848191982ca4a6ebdb2619', version: '0.13.96',
      release_id: 'splugrel_6b21da1326048191824522b9b98ec6b1' },
    status: 'DIRECT_CREATOR_METADATA_VERIFIED_HOST_OPEN'
  }
};

// --- minimal DOM ---
function runFetch(handler) {
  const tiles = {};
  const get = (id) => {
    if (!tiles[id]) tiles[id] = { id, textContent: '', dataset: {}, innerHTML: '' };
    return tiles[id];
  };
  // The plugin-versions card is a stable object with badge + p children, like a
  // real DOM node that returns the SAME children on every querySelector.
  const badge = { textContent: '', setAttribute(k, v) { this[k] = v; } };
  const p = { innerHTML: '' };
  const card = {
    badge, p,
    querySelector(sel) {
      if (sel === '.pStatus') return badge;
      if (sel === 'p') return p;
      return null;
    }
  };
  const document = {
    getElementById: get,
    querySelector: (sel) => (sel === '[data-card="plugin-versions"]' ? card : null),
    hidden: false,
    addEventListener: (type, fn) => {
      if (type === 'DOMContentLoaded') setTimeout(fn, 0);
    }
  };
  const win = { addEventListener: () => {} };
  const fetch = async () => handler();

  const fn = new Function('document', 'window', 'fetch', jsBlock);
  fn(document, win, fetch);
  return new Promise((r) => setTimeout(() => r({ tiles, badge, p }), 400));
}

function readResult(state) {
  const tiles = state.tiles;
  const txt = (id) => (tiles[id] ? tiles[id].textContent : null);
  return {
    account: txt('accountPluginVersion'),
    native: txt('nativeRuntimeVersion'),
    accountHint: tiles['accountPluginHint'] ? tiles['accountPluginHint'].textContent : null,
    nativeHint: tiles['nativeRuntimeHint'] ? tiles['nativeRuntimeHint'].textContent : null,
    badge: state.badge.textContent,
    cardText: state.p.innerHTML
  };
}

(async () => {
  // 1. binding override wins
  {
    const r = readResult(await runFetch(async () => ({ ok: true, json: async () => REAL_POINTER })));
    check('binding: account 0.13.96', r.account === '0.13.96');
    check('binding: native 0.1.100', r.native === '0.1.100');
    check('binding: hint names the 2026-12-16 binding', /2026-12-16/.test(r.accountHint + r.nativeHint));
  }

  // 2. plugin_surfaces fallback when binding is absent
  {
    const minimal = {
      plugin_surfaces: { native_runtime_version: '0.1.94', account_plugin_version: '0.13.90' }
    };
    const r = readResult(await runFetch(async () => ({ ok: true, json: async () => minimal })));
    check('fallback: account 0.13.90', r.account === '0.13.90');
    check('fallback: native 0.1.94', r.native === '0.1.94');
    check('fallback: notes incomplete binding', /2026-12-16/.test(r.nativeHint));
  }

  // 3. HTTP failure -> OFFEN, never a stale hardcoded version
  {
    const r = readResult(await runFetch(async () => ({ ok: false, status: 503, json: async () => ({}) })));
    check('HTTP 503 -> account OFFEN', r.account === 'OFFEN');
    check('HTTP 503 -> native OFFEN', r.native === 'OFFEN');
    check('HTTP 503 -> reason in hint', /HTTP 503/.test(r.nativeHint));
  }

  // 4. network error -> OFFEN
  {
    const r = readResult(await runFetch(async () => { throw new TypeError('fetch failed'); }));
    check('network error -> OFFEN', r.account === 'OFFEN' && r.native === 'OFFEN');
  }

  // 5. implausible versions -> OFFEN (no fake values)
  {
    // The binding is authoritative, so a bogus plugin_surfaces value must not
    // leak through; and a bogus binding value must be rejected rather than shown.
    const bogusBinding = {
      plugin_surfaces: { native_runtime_version: '0.1.94', account_plugin_version: '0.13.90' },
      current_original_release_binding_20261216: { native: { version: '0.1.100' }, alive: { version: '99.99.99' } }
    };
    const r = readResult(await runFetch(async () => ({ ok: true, json: async () => bogusBinding })));
    check('implausible binding value rejected -> OFFEN', r.account === 'OFFEN' || r.native === 'OFFEN');
  }

  // 6. missing plugin_surfaces -> OFFEN
  {
    const r = readResult(await runFetch(async () => ({ ok: true, json: async () => ({}) })));
    check('missing plugin_surfaces -> OFFEN', r.account === 'OFFEN' && r.native === 'OFFEN');
  }

  // 7. static: no hardcoded release numbers in the tile markup
  check('no hardcoded 0.13.16 tile', !/<strong id="accountPluginVersion">[^<]*0\.13\.16[^<]*<\/strong>/.test(html));
  check('no hardcoded 0.1.16 tile', !/<strong id="nativeRuntimeVersion">[^<]*0\.1\.16[^<]*<\/strong>/.test(html));
  check('tiles carry stable IDs', html.includes('id="accountPluginVersion"') && html.includes('id="nativeRuntimeVersion"'));
  check('footer build note present', /Build-Hinweis/.test(html) && /früherer Snapshot/i.test(html));

  let failed = 0;
  for (const [name, ok] of asserts) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name);
    if (!ok) failed++;
  }
  console.log('\n' + (asserts.length - failed) + '/' + asserts.length + ' passed');
  process.exit(failed ? 1 : 0);
})();