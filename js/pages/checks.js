/**
 * pages/checks.js: the Checks dashboard (checks.html).
 *
 * Shows what the browser says about this device, a results summary, and
 * a tile for each of the hardware checks in js/tests/. Pressing a tile's
 * button opens the check in the runner sheet (js/runner.js). Results are
 * saved in this browser only (js/store.js).
 *
 * Links from other pages:
 *   checks.html#run=<check id>   opens that check straight away
 *                                (used by the troubleshooter's
 *                                "Run the related check" button)
 * A failed check's "Get repair help" goes to troubleshoot.html#symptom=<id>.
 */
import { initSite, spotlight, staggerIn } from '../site.js';
import { tests } from '../tests/index.js';
import { detectDevice, deviceRows } from '../device.js';
import { esc, STATUS } from '../ui.js';
import { openRunner } from '../runner.js';
import { loadResults, saveResults } from '../store.js';

initSite();

const env = detectDevice();
let results = loadResults();
let filter = 'all';
const $ = (id) => document.getElementById(id);

/* ---------------- This device ---------------- */
function renderDevice() {
  $('device').innerHTML = deviceRows(env)
    .map(([k, v]) => `<div><dl><dt>${esc(k)}</dt><dd>${esc(v)}</dd></dl></div>`).join('');
}

/** Status of a check: its saved result, or "unsupported" if the browser can't do it. */
function statusOf(t) {
  if (!t.support(env).ok) return 'unsupported';
  return results[t.id]?.status || 'none';
}

/** Does a check's status match the filter chosen above the tiles? */
function matches(status) {
  if (filter === 'all') return true;
  if (filter === 'issue') return status === 'issue' || status === 'blocked';
  return status === filter;
}

/* ---------------- Check tiles ---------------- */
function renderTests() {
  $('tests').innerHTML = tests.map((t) => {
    const s = statusOf(t);
    const r = results[t.id];
    const label = s === 'unsupported' ? 'Why not?' : r ? 'Run again' : 'Start';
    return `
      <article class="test" data-status="${s}" ${matches(s) ? '' : 'hidden'}>
        <div class="test-top"><span class="ico" aria-hidden="true">${t.icon}</span><span class="chip s-${s}">${STATUS[s]}</span></div>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.blurb)}</p>
        ${r?.note && s !== 'unsupported' ? `<p class="note">${esc(r.note)}</p>` : ''}
        <button class="btn btn-small ${s === 'none' ? 'btn-dark' : ''}" type="button" data-run="${t.id}" aria-label="${esc(label)}: ${esc(t.name)}">${label}</button>
      </article>`;
  }).join('');
  const shown = $('tests').querySelectorAll('.test:not([hidden])').length;
  $('tests-empty').hidden = shown > 0;
  renderScore();
}

/* ---------------- Summary ---------------- */
function renderScore() {
  const count = { pass: 0, issue: 0, blocked: 0, unsupported: 0, none: 0 };
  tests.forEach((t) => { count[statusOf(t)]++; });
  const n = tests.length;
  const parts = [
    ['pass', 'Working', 'var(--ok)'],
    ['issue', count.issue === 1 ? 'Problem' : 'Problems', 'var(--bad)'],
    ['blocked', 'Blocked', 'var(--warn)'],
    ['unsupported', 'Can\'t run here', 'var(--ink-3)'],
    ['none', 'Not run', 'var(--line)'],
  ];
  const seg = ([k, , colour]) => (count[k] && k !== 'none' ? `<span style="width:${(count[k] / n) * 100}%;background:${colour}"></span>` : '');
  $('score').innerHTML = `
    <p class="score-big">${count.pass}<small>of ${n} working</small></p>
    <div class="bar" aria-hidden="true">${parts.map(seg).join('')}</div>
    <ul class="score-legend">
      ${parts.filter(([k]) => count[k] || k === 'pass' || k === 'none').map(([k, label, colour]) => `<li><i style="background:${colour}"></i><b>${count[k]}</b> ${label}</li>`).join('')}
    </ul>`;
}

/* ---------------- Running a check ---------------- */
function runTest(id) {
  const test = tests.find((t) => t.id === id);
  if (!test) return;
  openRunner(test, env, {
    onResult(testId, result) {
      results[testId] = result;
      saveResults(results);
      renderTests();
    },
    onNext(fromId) {
      // Next check that hasn't been run yet (and can run here), wrapping around.
      const start = tests.findIndex((t) => t.id === fromId);
      for (let i = 1; i < tests.length; i++) {
        const t = tests[(start + i) % tests.length];
        if (statusOf(t) === 'none') { runTest(t.id); return; }
      }
    },
    onHelp(symptom) {
      // The troubleshooter lives on its own page; it reads the symptom from the address.
      location.href = `troubleshoot.html#symptom=${encodeURIComponent(symptom)}&device=${env.type}`;
    },
  });
}

/* ---------------- Report ---------------- */
/** Plain-text report to paste into a message or show a repair shop. */
function buildReport() {
  const lines = ['Device check report', new Date().toLocaleString(), ''];
  deviceRows(env).forEach(([k, v]) => lines.push(`${k}: ${v}`));
  lines.push('');
  tests.forEach((t) => {
    const s = statusOf(t);
    const note = s === 'unsupported' ? '' : results[t.id]?.note;
    lines.push(`${t.name}: ${STATUS[s]}${note ? ` (${note})` : ''}`);
  });
  return lines.join('\n');
}

async function copyReport() {
  const text = buildReport();
  const msg = $('copy-msg');
  try {
    await navigator.clipboard.writeText(text);
    msg.textContent = 'Report copied. Paste it into a message or show it to a repair shop.';
  } catch {
    // Clipboard blocked: show the text so it can be copied by hand.
    msg.innerHTML = `Copying isn't allowed here, so select and copy this:<textarea readonly rows="8" aria-label="Report text">${esc(text)}</textarea>`;
    msg.querySelector('textarea').select();
  }
}

/* ---------------- Deep link: checks.html#run=<id> ---------------- */
function runFromHash() {
  const m = location.hash.match(/^#run=([\w-]+)/);
  if (!m) return;
  // Clear the hash so closing the check and reloading doesn't reopen it.
  history.replaceState(null, '', location.pathname + location.search);
  runTest(m[1]);
}

/* ---------------- Start ---------------- */
renderDevice();
renderTests();
staggerIn($('tests')); // the tiles cascade in once (motion.css)

$('tests').addEventListener('click', (e) => {
  const id = e.target.closest('[data-run]')?.dataset.run;
  if (id) runTest(id);
});
spotlight($('tests'), '.test');

$('filter').addEventListener('change', (e) => {
  if (e.target.name !== 'show') return;
  filter = e.target.value;
  renderTests();
  staggerIn($('tests'));
});

document.querySelectorAll('[data-copy-report]').forEach((b) => b.addEventListener('click', copyReport));
$('clear-results').addEventListener('click', () => {
  results = {};
  saveResults(results);
  renderTests();
  $('copy-msg').textContent = 'Results cleared.';
});

window.addEventListener('hashchange', runFromHash);
runFromHash();
