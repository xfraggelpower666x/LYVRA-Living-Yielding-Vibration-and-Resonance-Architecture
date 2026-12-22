// Regression: dashboard version tiles read the CURRENT_POINTER.json.
// Extracts the real v0.3.3 block from WEBLyvra/live/dist/dashboard/index.html.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const html = fs.readFileSync(path.join(ROOT, 'WEBLyvra/live/dist/dashboard/index.html'), 'utf8');

function extractBlock() {
  const m = html.match(/<script>\s*('use strict';.*?)\n<\/script>/s);
  if (!m) throw new Error('dashboard inline script not found');
  const js = m[1];
  const start = js.indexOf('/* v0.3.3: plugin versions');
  const end = js.indexOf('/* v0.3.0: preserved motion');
  if (start < 0 || end < 0) throw new Error('v0.3.3 readback block not found');
  return js.slice(start, end);
}

function runCase(pointerImpl) {
  const tiles = {};
  const el = (id) => {
    if (!tiles[id]) tiles[id] = { textContent: '', dataset: {} };
    return tiles[id];
  };
  const listeners = {};
  const document = {
    getElementById: el,
    addEventListener: (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); },
    querySelector: () => null
  };
  const window = { addEventListener: (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); } };
  const fetch = async () => pointerImpl();

  new Function('document', 'window', 'fetch', extractBlock())(document, window, fetch);
  (listeners.DOMContentLoaded || []).forEach((f) => f());
  return new Promise((resolve) =>
    setTimeout(() => resolve({
      account: tiles.accountPluginVersion && tiles.accountPluginVersion.textContent,
      native: tiles.nativeRuntimeVersion && tiles.nativeRuntimeVersion.textContent,
      accountHint: tiles.accountPluginHint && tiles.accountPluginHint.textContent,
      nativeHint: tiles.nativeRuntimeHint && tiles.nativeRuntimeHint.textContent
    }), 30)
  );
}

const realPointer = () => ({
  ok: true,
  json: async () => ({
    plugin_surfaces: { native_runtime_version: '0.1.94', account_plugin_version: '0.13.90' },
    current_original_release_binding_20261216: {
      native: { plugin_id: 'plugins_6ab3a345db308191b8ad7ef6311f8a29', version: '0.1.100', release_id: 'splugrel_6b21d9ff95c8819194d5d4a620b2028f' },
      alive: { plugin_id: 'plugin_06a4fc64dd848191982ca4a6ebdb2619', version: '0.13.96', release_id: 'splugrel_6b21da1326048191824522b9b98ec6b1' }
    }
  })
});

const minimalPointer = () => ({
  ok: true,
  json: async () => ({ plugin_surfaces: { native_runtime_version: '0.1.94', account_plugin_version: '0.13.90' } })
});

const failing = () => ({ ok: false, status: 503, json: async () => ({}) });

const asserts = [];
function check(name, cond) { asserts.push([name, !!cond]); }

(async () => {
  const binding = await runCase(realPointer);
  check('binding: account 0.13.96', binding.account === '0.13.96');
  check('binding: native 0.1.100', binding.native === '0.1.100');
  check('binding: notes the 2026-12-16 source', /2026-12-16/.test(binding.accountHint + binding.nativeHint));

  const minimal = await runCase(minimalPointer);
  check('fallback: account 0.13.90', minimal.account === '0.13.90');
  check('fallback: native 0.1.94', minimal.native === '0.1.94');
  check('fallback: mentions incomplete binding', /vollständige 2026-12-16-Bindung/.test(minimal.nativeHint));

  const failed = await runCase(failing);
  check('failure: account OFFEN', failed.account === 'OFFEN');
  check('failure: native OFFEN', failed.native === 'OFFEN');
  check('failure: reason surfaced', /HTTP 503/.test(failed.nativeHint));

  // No hardcoded releases anywhere in the tile markup.
  check('no hardcoded 0.13.16', !html.includes('>0.13.16<'));
  check('no hardcoded 0.1.16', !html.includes('>0.1.16<'));
  // Footer build note must be present.
  check('footer build note present', html.includes('früherer Snapshot'));

  let failedCount = 0;
  for (const [name, ok] of asserts) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name);
    if (!ok) failedCount++;
  }
  console.log('\n' + (asserts.length - failedCount) + '/' + asserts.length + ' passed');
  process.exit(failedCount ? 1 : 0);
})();