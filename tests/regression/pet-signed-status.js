// Regression: Pet signed-expression endpoint failures surface a real reason.
// Extracts the real readSigned()/setSignedNote() from pet-dashboard.js.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const js = fs.readFileSync(path.join(ROOT, 'WEBLyvra/live/dist/dashboard/pet-dashboard.js'), 'utf8');

function buildEnv(handler) {
  const mkEl = (tag) => ({
    tagName: (tag || 'div').toUpperCase(),
    textContent: '',
    dataset: {},
    style: {},
    children: [],
    attrs: {},
    className: '',
    hidden: false,
    _l: {},
    setAttribute(k, v) { this.attrs[k] = v; if (k === 'hidden') this.hidden = (v === '' || v === 'true'); },
    getAttribute(k) { return this.attrs[k]; },
    appendChild(c) { this.children.push(c); return c; },
    append(c) { this.children.push(c); return c; },
    insertAdjacentElement(pos, el2) { this.children.push(el2); return el2; },
    addEventListener(t, fn) { this._l[t] = fn; },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  });

  const sprite = mkEl('div');
  const label = mkEl('strong');
  const buttons = ['idle', 'greeting', 'fraggle', 'heart', 'music', 'thinking', 'glitch'].map((s) =>
    Object.assign(mkEl('button'), { dataset: { 'pet-dashboard-set': s }, textContent: s })
  );
  const top = mkEl('div');
  const root = mkEl('section');
  root.dataset['pet-dashboard'] = '';
  root.querySelector = (sel) => {
    if (sel === '[data-pet-dashboard-sprite]') return sprite;
    if (sel === '[data-pet-dashboard-state]') return label;
    if (sel === '.petDashTop') return top;
    return null;
  };
  root.querySelectorAll = (sel) => (sel === '[data-pet-dashboard-set]' ? buttons : []);

  const created = [];
  const docListeners = {};
  const document = {
    querySelector: (sel) => (sel === '[data-pet-dashboard]' ? root : null),
    querySelectorAll: (sel) => (sel === '[data-pet-dashboard-set]' ? buttons : []),
    addEventListener: (t, fn) => { (docListeners[t] = docListeners[t] || []).push(fn); },
    hidden: false,
    body: mkEl('body'),
    createElement: (t) => { const e = mkEl(t); created.push(e); return e; }
  };
  const win = {
    addEventListener: (t, fn) => { (windowListeners[t] = windowListeners[t] || []).push(fn); },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    crypto: { subtle: { importKey: async () => ({}), verify: async () => false } }
  };
  const windowListeners = {};

  new Function('document', 'window', 'fetch', js)(document, win, async () => handler());

  const binding = created.find((e) => e.className === 'petDashNote' && e.textContent.includes('Pet startet automatisch'));
  const note = binding ? created[created.indexOf(binding) + 1] : null;
  return { label, note, fireDoc: (t, ev) => (docListeners[t] || []).forEach((f) => f(ev)) };
}

const flush = () => new Promise((r) => setTimeout(r, 30));

const asserts = [];
function check(name, cond) { asserts.push([name, !!cond]); }

(async () => {
  // 1. HTTP 503 must show the reason and stay idle.
  {
    const env = buildEnv(async () => ({
      ok: false, status: 503,
      json: async () => ({ status: 'SOURCE_UNAVAILABLE', reason: 'NATIVE_SOURCE_HTTP_502' })
    }));
    env.fireDoc('visibilitychange', { hidden: false });
    await flush();
    check('503: state is idle', env.label.textContent === 'DEMO · IDLE');
    check('503: note visible', env.note && !env.note.hidden);
    check('503: reason mentions HTTP 503', env.note && /HTTP 503/.test(env.note.textContent));
    check('503: note says calm presence', env.note && /ruhige Präsenz/.test(env.note.textContent));
  }

  // 2. Transport-level failure must also surface.
  {
    const env = buildEnv(async () => { throw new Error('Network down'); });
    env.fireDoc('visibilitychange', { hidden: false });
    await flush();
    check('network: note visible', env.note && !env.note.hidden);
    check('network: reason surfaced', env.note && /Network down/.test(env.note.textContent));
  }

  // 3. NO_APPROVED_EVENT must stay quiet (normal idle, not an outage).
  {
    const env = buildEnv(async () => ({ ok: true, status: 200, json: async () => ({ status: 'NO_APPROVED_EVENT' }) }));
    env.fireDoc('visibilitychange', { hidden: false });
    await flush();
    check('NO_APPROVED_EVENT: note hidden', env.note && env.note.hidden);
  }

  // 4. EXPIRED must stay quiet too.
  {
    const env = buildEnv(async () => ({ ok: true, status: 200, json: async () => ({ status: 'EXPIRED' }) }));
    env.fireDoc('visibilitychange', { hidden: false });
    await flush();
    check('EXPIRED: note hidden', env.note && env.note.hidden);
  }

  // 5. The old silent-swallow catch must be gone.
  check('no generic catch swallow', !js.includes('}catch{if(ticket===signedTicket)resetSigned();}'));
  check('setSignedNote helper exists', js.includes('function setSignedNote'));
  check('note is inside the Pet panel (not body)', js.includes("binding.insertAdjacentElement('afterend',signedNoteEl)"));

  let failed = 0;
  for (const [name, ok] of asserts) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name);
    if (!ok) failed++;
  }
  console.log('\n' + (asserts.length - failed) + '/' + asserts.length + ' passed');
  process.exit(failed ? 1 : 0);
})();