/**
 * troubleshooter.js: walks the decision tree in data/troubleshooter.js.
 *
 * State is just: which device, which symptom, and the list of node ids
 * visited so far (so Back is simply "drop the last id").
 * The page module (js/pages/troubleshoot.js) decides what "Run the
 * related check" does, and saves the state so Back from another page
 * returns to the same question.
 */
import { devices, symptoms, nodes } from './data/troubleshooter.js';
import { esc, list } from './ui.js';

const KIND = {
  diy: 'You can likely fix this yourself',
  shop: 'This needs a repair shop',
  danger: 'Stop and stay safe',
};

// Added to every shop outcome: getting a fair, safe repair.
const SHOP_TIPS = [
  'Back up your data first if you can.',
  'Check whether it\'s still under warranty or insurance before paying anyone.',
  'Ask for a written quote before work starts, and compare a second shop if it\'s expensive.',
  'Bring your results from the Checks page (use Copy report) so the shop knows what you\'ve tested.',
];

let state = { device: null, symptom: null, path: [] };
let root;
let onRunTest = () => {};

/** Pick the right text for this device from a string or { phone, tablet, laptop, all }. */
function pick(value, device) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[device] ?? value.all ?? '';
}

export function initTroubleshooter(el, env, { runTest }) {
  root = el;
  onRunTest = runTest;
  state.device = env.type; // start with the detected device type
  root.addEventListener('click', onClick);
  render();
}

export const getState = () => state;
export function setState(s) {
  if (s && typeof s === 'object') state = { device: s.device ?? state.device, symptom: s.symptom ?? null, path: Array.isArray(s.path) ? s.path.filter((id) => nodes[id]) : [] };
  if (root) render();
}

/** Jump straight to a symptom (used by "Get repair help" on a failed check). */
export function startSymptom(symptomId) {
  const s = symptoms.find((x) => x.id === symptomId);
  if (!s) return;
  state.symptom = s.id;
  state.path = [s.start];
  render();
}

function onClick(e) {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const { act, val } = t.dataset;
  if (act === 'device') { state.device = val; state.symptom = null; state.path = []; }
  if (act === 'symptom') startSymptom(val);
  if (act === 'next') state.path.push(val);
  if (act === 'back') { state.path.pop(); if (!state.path.length) state.symptom = null; }
  if (act === 'restart') { state.symptom = null; state.path = []; }
  if (act === 'guide') { state.symptom = 'guide'; state.path = [val]; }
  if (act === 'test') { onRunTest(val); return; }
  render();
  root.closest('section')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function render() {
  const d = state.device;
  const deviceRow = `
    <p class="ts-label" id="ts-dev">Which device?</p>
    <div class="seg" role="group" aria-labelledby="ts-dev">
      ${devices.map((x) => `<button type="button" data-act="device" data-val="${x.id}" aria-pressed="${x.id === d}">${x.label}</button>`).join('')}
    </div>`;

  // Steps 1 and 2: device and symptom
  if (!state.path.length) {
    const avail = symptoms.filter((s) => !s.devices || s.devices.includes(d));
    root.innerHTML = `
      ${deviceRow}
      <h2 class="q" style="margin-top:32px">What's the problem?</h2>
      <div class="choices">
        ${avail.map((s) => `<button type="button" class="choice" data-act="symptom" data-val="${s.id}"><b>${esc(s.label)}</b></button>`).join('')}
      </div>
      ${guideIndex()}`;
    return;
  }

  // Step 3+: a question or an outcome
  const id = state.path[state.path.length - 1];
  const node = nodes[id];
  const crumbs = breadcrumbs();
  const nav = `
    <div class="row" style="margin:6px 0 16px">
      <button type="button" class="btn btn-small" data-act="back">Back</button>
      <button type="button" class="btn btn-small" data-act="restart">Start over</button>
    </div>`;

  root.innerHTML = `${crumbs}${node.kind ? outcome(node, d) : question(node, d)}${nav}`;
}

function breadcrumbs() {
  const sym = symptoms.find((s) => s.id === state.symptom);
  const dev = devices.find((x) => x.id === state.device);
  const parts = [dev?.label, sym?.label].filter(Boolean);
  return `<div class="steps-nav">${parts.map((p) => `<span class="crumb">${esc(p)}</span>`).join('')}</div>`;
}

function question(node, d) {
  const help = pick(node.help, d);
  const opts = node.options.filter((o) => !o.devices || o.devices.includes(d));
  return `
    <h2 class="q">${esc(pick(node.q, d))}</h2>
    ${help ? `<div class="help">${esc(help)}</div>` : ''}
    <div class="choices">
      ${opts.map((o) => `<button type="button" class="choice" data-act="next" data-val="${o.next}"><b>${esc(o.label)}</b>${o.hint ? `<small>${esc(o.hint)}</small>` : ''}</button>`).join('')}
    </div>`;
}

function outcome(node, d) {
  const steps = node.steps.map((s) => pick(s, d)).filter(Boolean);
  const ifNot = pick(node.ifNot, d);
  return `
    <article class="outcome o-${node.kind}">
      <div class="outcome-head">
        <span class="kind">${KIND[node.kind]}</span>
        <h2>${esc(node.title)}</h2>
        <p>${esc(node.why)}</p>
      </div>
      <div class="outcome-body">
        <h3>${node.kind === 'shop' ? 'What to do' : node.kind === 'danger' ? 'Do this now' : 'Try these steps'}</h3>
        <ol>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        ${node.warn?.length ? `<h3>Safety</h3>${list(node.warn, 'warn')}` : ''}
        ${ifNot ? `<h3>If that doesn't fix it</h3><p>${esc(ifNot)}</p>` : ''}
        ${node.kind === 'shop' ? `<h3>Before you go to a shop</h3>${list(SHOP_TIPS)}` : ''}
        ${node.kind === 'danger' ? '<p class="mute">Damaged batteries and devices go to a battery or e-waste drop-off, never household rubbish.</p>' : ''}
        ${node.test ? `<button type="button" class="btn btn-dark" data-act="test" data-val="${node.test}">Run the related check</button>` : ''}
      </div>
    </article>`;
}

/** A list of every outcome, so people can jump straight to a guide. */
function guideIndex() {
  const items = Object.entries(nodes).filter(([, n]) => n.kind);
  return `
    <details class="more">
      <summary>Skip the questions: browse all ${items.length} answers</summary>
      <ul class="guide-list">
        ${items.map(([id, n]) => `<li><button type="button" data-act="guide" data-val="${id}">${esc(n.title)}</button></li>`).join('')}
      </ul>
    </details>`;
}
