/**
 * pages/used.js: the "Buying used?" page (used.html). Two tools:
 *
 * 1. Inspection checklist
 *    Pick phone, tablet or laptop, then mark each check as Passed,
 *    Problem or Skip while you look the device over. Walk-away checks
 *    (critical: true in the data) are labelled. A summary keeps count and
 *    gives a verdict: walk away if any walk-away check failed. Answers
 *    are kept in sessionStorage, so a reload doesn't lose them.
 *
 * 2. Repair or replace?
 *    A small calculator built on the rules of thumb in repairRules
 *    (js/data/tools.js), led by the 50 percent rule: if a repair costs
 *    more than half of what a similar replacement costs today, lean
 *    towards replacing. It explains every reason in plain words.
 */
import { initSite, savedDevice, saveDevice, revealChildren } from '../site.js';
import { detectDevice } from '../device.js';
import { usedChecklist, repairRules } from '../data/tools.js';
import { esc } from '../ui.js';

initSite();

const $ = (id) => document.getElementById(id);
const env = detectDevice();
const ANSWERS_KEY = 'device-check:used';
const LABEL = { phone: 'phone', tablet: 'tablet', laptop: 'laptop' };

/* =====================================================================
   1. Inspection checklist
   ===================================================================== */

let device = savedDevice() || env.type;
let answers = loadAnswers(); // { phone: { itemId: 'pass' | 'problem' | 'skip' }, ... }

function loadAnswers() {
  try { return JSON.parse(sessionStorage.getItem(ANSWERS_KEY)) || {}; } catch { return {}; }
}
function saveAnswers() {
  try { sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers)); } catch { /* storage blocked */ }
}

/** First sentence of a check, shortened, for the summary list. */
function shortCheck(text) {
  const first = text.split(/(?<=\.)\s/)[0].replace(/\.$/, '');
  return first.length > 90 ? `${first.slice(0, 87).replace(/\s+\S*$/, '')}…` : first;
}

function renderChecklist() {
  const items = usedChecklist[device];
  const mine = answers[device] || {};
  // Group by area, keeping the order areas first appear in the data.
  const areas = [];
  items.forEach((it) => {
    let a = areas.find((x) => x.name === it.area);
    if (!a) areas.push(a = { name: it.area, items: [] });
    a.items.push(it);
  });

  $('checklist').innerHTML = areas.map((a, ai) => `
    <section class="area" aria-labelledby="area-${ai}">
      <h3 id="area-${ai}">${esc(a.name)}</h3>
      <ol class="items">
        ${a.items.map((it) => `
          <li class="item" id="item-${esc(it.id)}">
            <p class="item-check" id="chk-${esc(it.id)}">${it.critical ? '<span class="flag-tag">Walk-away check</span>' : ''}${esc(it.check)}</p>
            <p class="item-flag"><b>Red flag:</b> ${esc(it.redFlag)}</p>
            <div class="item-foot">
              <details class="why"><summary>Why it matters</summary><p>${esc(it.why)}</p></details>
              <fieldset class="answer" aria-describedby="chk-${esc(it.id)}">
                <legend class="sr">Result of this check</legend>
                ${[['pass', 'Passed'], ['problem', 'Problem'], ['skip', 'Skip']].map(([v, l]) => `
                  <label><input type="radio" name="ans-${esc(it.id)}" value="${v}" ${mine[it.id] === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}
              </fieldset>
            </div>
          </li>`).join('')}
      </ol>
    </section>`).join('');
  // Items further down rise in as they scroll into view (motion.css).
  revealChildren($('checklist'), '.area > h3, .item');
  renderSummary();
}

function renderSummary() {
  const items = usedChecklist[device];
  const mine = answers[device] || {};
  const n = items.length;
  const by = (v) => items.filter((it) => mine[it.id] === v);
  const pass = by('pass');
  const problem = by('problem');
  const skip = by('skip');
  const done = pass.length + problem.length + skip.length;
  const criticalFail = problem.filter((it) => it.critical);
  const otherFail = problem.filter((it) => !it.critical);
  const criticalLeft = items.filter((it) => it.critical && !mine[it.id]);
  const criticalSkipped = skip.filter((it) => it.critical);
  const listOf = (arr) => `<ul>${arr.map((it) => `<li><a href="#item-${esc(it.id)}">${esc(shortCheck(it.check))}</a></li>`).join('')}</ul>`;

  let verdict;
  if (criticalFail.length) {
    verdict = { cls: 'v-bad', title: 'Walk away', text: `A walk-away check failed. Don't buy this ${LABEL[device]}, whatever the price.`, list: listOf(criticalFail) };
  } else if (otherFail.length) {
    verdict = { cls: 'v-warn', title: 'Ask for a lower price, or think twice', text: `No walk-away problems so far, but ${otherFail.length === 1 ? 'one check' : `${otherFail.length} checks`} found a problem. Use ${otherFail.length === 1 ? 'it' : 'them'} to negotiate, or keep looking.`, list: listOf(otherFail) };
  } else if (done === n && criticalSkipped.length) {
    verdict = { cls: 'v-warn', title: 'Check the walk-away items first', text: `You skipped ${criticalSkipped.length === 1 ? 'a walk-away check' : `${criticalSkipped.length} walk-away checks`}. Don't pay until ${criticalSkipped.length === 1 ? 'it has' : 'they have'} been done.`, list: listOf(criticalSkipped) };
  } else if (done === n) {
    verdict = { cls: 'v-ok', title: 'No red flags found', text: `Everything you checked passed${skip.length ? `, with ${skip.length} skipped` : ''}. Before you pay, run the hardware checks on it too.`, list: '' };
  } else {
    verdict = { cls: '', title: 'Keep going', text: criticalLeft.length ? `${criticalLeft.length} walk-away check${criticalLeft.length === 1 ? '' : 's'} still to do. They're labelled in the list.` : 'All the walk-away checks are done. Finish the rest if you can.', list: '' };
  }

  const w = (arr, colour) => (arr.length ? `<span style="width:${(arr.length / n) * 100}%;background:${colour}"></span>` : '');
  $('used-summary').innerHTML = `
    <h2>Your inspection</h2>
    <p class="count mono">${done}<small>of ${n} checked</small></p>
    <div class="bar" aria-hidden="true">${w(pass, 'var(--ok)')}${w(problem, 'var(--bad)')}${w(skip, 'var(--ink-3)')}</div>
    <div class="verdict-box ${verdict.cls}" role="status">
      <h3>${verdict.title}</h3>
      <p>${verdict.text}</p>
      ${verdict.list}
    </div>
    <p class="small mute">Then test the hardware: open this site on the ${LABEL[device]} you're buying and <a href="checks.html">run the checks</a> for the screen, touch, speakers, cameras and more.</p>
    <div class="row"><button class="btn btn-small" type="button" id="used-reset">Start again</button></div>`;
}

function initChecklist() {
  const seg = $('used-device');
  const radio = seg.querySelector(`input[value="${device}"]`) || seg.querySelector('input');
  radio.checked = true;
  device = radio.value;
  seg.syncThumb?.();

  seg.addEventListener('change', (e) => {
    device = e.target.value;
    saveDevice(device);
    renderChecklist();
  });
  $('checklist').addEventListener('change', (e) => {
    const m = e.target.name?.match(/^ans-(.+)$/);
    if (!m) return;
    (answers[device] ||= {})[m[1]] = e.target.value;
    saveAnswers();
    renderSummary();
  });
  $('used-summary').addEventListener('click', (e) => {
    if (e.target.id !== 'used-reset') return;
    answers[device] = {};
    saveAnswers();
    renderChecklist();
    $('checklist-h').focus?.();
  });
  renderChecklist();
}

/* =====================================================================
   2. Repair or replace?
   ===================================================================== */

// Rough years of everyday use we assume for each kind of device. Only used
// for the "past about half its useful life" rule. These are our own
// round-number assumptions, not a measured figure, and the result says so.
const LIFE = { phone: 5, tablet: 6, laptop: 7 };
const rule = (id) => repairRules.rules.find((r) => r.id === id);
const VERDICT = {
  repair: { cls: 'r-repair', title: 'Repair it' },
  replace: { cls: 'r-replace', title: 'Replace it' },
  close: { cls: 'r-close', title: 'Close call' },
};

/**
 * Work out a recommendation. Pure function: numbers in, advice out.
 * @returns {{ verdict, ratio, base, reasons: [{ why, advice }] }}
 */
export function recommend({ type, age, price, quote, replace, problem, updates }) {
  const base = replace > 0 ? replace : price;
  const ratio = quote / base;
  const pct = Math.round(ratio * 100);
  const half = LIFE[type] / 2;
  const old = age >= half;
  const reasons = [];
  const add = (id, why) => reasons.push({ why, advice: rule(id).advice });
  let verdict;

  if (problem === 'swollen') add('rule-swollen-battery', 'A swollen battery is a fire risk.');

  if (updates === 'no') {
    add('rule-no-updates', 'It no longer gets security updates, or support ends within about a year.');
    verdict = ratio < 0.25 ? 'close' : 'replace';
  } else if (ratio > 0.5) {
    add('rule-50-percent', `The quote is ${pct}% of the replacement cost, over the 50 percent line.`);
    if (old) {
      add('rule-old-and-pricey', `At ${age} year${age === 1 ? '' : 's'} old it's past about half the life we assume for a ${type} (around ${LIFE[type]} years).`);
      verdict = 'replace';
    } else {
      reasons.push({ why: `It's fairly new (under ${half} years) and still gets updates.`, advice: 'That is the one case where paying more than half can still make sense, so get a second quote before you decide.' });
      verdict = 'close';
    }
  } else if (ratio < 0.25) {
    add('rule-cheap-repair', `The quote is only ${pct}% of the replacement cost and it still gets security updates.`);
    verdict = 'repair';
  } else {
    add('rule-middle-ground', `The quote is ${pct}% of the replacement cost, between 25 and 50 percent.`);
    verdict = ['battery', 'swollen', 'screen', 'slow'].includes(problem) ? 'repair' : 'close';
  }

  const problemRule = {
    battery: ['rule-battery', 'The main problem is the battery.'],
    screen: ['rule-screen-port', 'The fault is a screen, port or keyboard, and the rest works.'],
    board: ['rule-board', 'The fault is on the main board.'],
    liquid: ['rule-liquid', 'It has had liquid damage.'],
    multiple: ['rule-multiple-faults', 'There is more than one fault.'],
    slow: ['rule-slow', 'It works but feels slow.'],
  }[problem];
  if (problemRule) add(...problemRule);

  if (verdict === 'replace') add('rule-replace-well', 'If you replace it:');
  add('rule-data', 'Either way:');
  return { verdict, ratio, base, reasons };
}

/** Read the form, show errors next to bad fields, and return values or null. */
function readForm(form) {
  const num = (name) => {
    const v = form.elements[name].value.trim();
    return v === '' ? NaN : Number(v);
  };
  const values = {
    type: form.elements.type.value,
    age: num('age'),
    price: num('price'),
    quote: num('quote'),
    replace: num('replace'),
    problem: form.elements.problem.value,
    updates: form.querySelector('input[name="updates"]:checked')?.value || '',
  };
  const errors = [];
  const bad = (name, msg) => { errors.push(msg); form.elements[name].setAttribute?.('aria-invalid', 'true'); };
  ['age', 'price', 'quote', 'replace'].forEach((n) => form.elements[n].removeAttribute('aria-invalid'));
  if (!(values.age >= 0)) bad('age', 'Enter how old the device is, in years.');
  if (!(values.replace > 0) && !(values.price > 0)) bad('price', 'Enter what it cost new, or what a replacement costs today.');
  if (!(values.quote >= 0)) bad('quote', 'Enter the repair quote.');
  if (!values.updates) errors.push('Say whether it still gets security updates. If you are not sure, the FAQ explains how to check.');
  if (Number.isNaN(values.replace)) values.replace = 0;
  return errors.length ? { errors } : { values };
}

function renderResult(out, { verdict, ratio, base, reasons }, values) {
  const v = VERDICT[verdict];
  const usedOriginal = !(values.replace > 0);
  out.innerHTML = `
    <div class="result ${v.cls}">
      <span class="kind">Our suggestion</span>
      <h3>${v.title}</h3>
      <p class="ratio">Quote ${fmt(values.quote)} / ${usedOriginal ? 'original price' : 'replacement'} ${fmt(base)} = ${Math.round(ratio * 100)}%</p>
      ${values.problem === 'swollen' ? '<p class="callout red"><strong>Stop using and charging it now.</strong> Keep it away from anything that can burn until it is repaired.</p>' : ''}
      <ul>${reasons.map((r) => `<li><b>${esc(r.why)}</b> ${esc(r.advice)}</li>`).join('')}</ul>
      ${usedOriginal ? '<p class="small mute">We compared the quote with what it cost new. What a similar replacement costs today (ideally refurbished) is a fairer comparison, so add it if you know it.</p>' : ''}
      <p class="small mute">These are rules of thumb, not hard limits.</p>
    </div>`;
}

const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en');

function initCalculator() {
  const form = $('calc-form');
  const out = $('calc-out');
  form.elements.type.value = savedDevice() || env.type;
  let shown = false;

  const run = () => {
    const { values, errors } = readForm(form);
    if (errors) {
      out.innerHTML = `<div class="result"><h3>A few details missing</h3><ul>${errors.map((e) => `<li class="err">${esc(e)}</li>`).join('')}</ul></div>`;
      return;
    }
    renderResult(out, recommend(values), values);
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    shown = true;
    run();
    if (window.matchMedia?.('(max-width: 900px)').matches) out.scrollIntoView?.({ block: 'start' });
  });
  // After the first result, keep it up to date as the inputs change.
  form.addEventListener('input', () => { if (shown) run(); });
  form.addEventListener('change', () => { if (shown) run(); });

  $('rules-notes').textContent = repairRules.notes;
  $('good-value').innerHTML = repairRules.goodValueRepairs.map((x) => `<li>${esc(x)}</li>`).join('');
  $('poor-value').innerHTML = repairRules.poorValueRepairs.map((x) => `<li>${esc(x)}</li>`).join('');
}

initChecklist();
initCalculator();
