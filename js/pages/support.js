/**
 * pages/support.js: Talk to a technician (support.html), a Plus feature.
 *
 * Everything here is a demo. Guests see the Plus card from plan.js and the
 * sample technician profiles. Members get a booking panel (device, problem,
 * optional check report, video or chat, a time slot) and a demo chat whose
 * replies are pre-written. A "request" only updates a counter in this
 * browser's localStorage: nothing is sent and no one will call. No name,
 * phone, email or payment details are ever asked for.
 */
import { initSite, savedDevice, initSeg, prefersReducedMotion } from '../site.js';
import { PLUS, isMember, renderGate, onPlanChange, leaveDemo } from '../plan.js';
import { loadResults } from '../store.js';
import { esc } from '../ui.js';

initSite();

const SESSIONS_KEY = 'device-check:tech-sessions';
const RESULTS_KEY = 'device-check:results:v1';
const PER_MONTH = PLUS.sessionsPerMonth;

const DEVICES = [
  { id: 'phone', label: 'Phone' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'laptop', label: 'Laptop' },
];
const PROBLEMS = [
  { id: 'charging', label: 'Charging problems' },
  { id: 'battery', label: 'Battery runs out fast' },
  { id: 'screen', label: 'Screen or touch problems' },
  { id: 'water', label: 'It got wet' },
  { id: 'sound', label: 'Speakers or microphone' },
  { id: 'camera', label: 'Camera problems' },
  { id: 'keyboard', label: 'Keyboard or trackpad' },
  { id: 'slow', label: 'Slow or freezing' },
  { id: 'wifi', label: 'Wi-Fi or Bluetooth' },
  { id: 'other', label: 'Something else' },
];
const TECHS = [
  { id: 'maya', name: 'Maya R.' },
  { id: 'tomas', name: 'Tomas K.' },
  { id: 'aiko', name: 'Aiko N.' },
  { id: 'daniel', name: 'Daniel O.' },
];
const TYPES = [
  { id: 'video', label: 'Video' },
  { id: 'chat', label: 'Chat' },
];
const SLOT_TIMES = [[9, 0], [10, 30], [13, 0], [15, 30], [18, 0]]; // local time, 20-minute sessions
const DAYS = 3;

const app = document.getElementById('tech-app');
const chatEl = document.getElementById('tech-chat');
const list = document.getElementById('tech-list');

/* A polite live region outside the parts that get redrawn. */
const status = document.createElement('p');
status.className = 'sr';
status.setAttribute('aria-live', 'polite');
app.after(status);
const say = (msg) => { status.textContent = ''; setTimeout(() => { status.textContent = msg; }, 60); };

document.querySelectorAll('[data-tech-sessions]').forEach((n) => { n.textContent = String(PER_MONTH); });

/* ---------------- Stored requests (this browser only) ---------------- */
function monthStamp(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
function readSessions() {
  const empty = { month: monthStamp(), used: 0, requests: [] };
  try {
    const d = JSON.parse(localStorage.getItem(SESSIONS_KEY));
    if (!d || d.month !== monthStamp() || !Array.isArray(d.requests)) return empty;
    const requests = d.requests.filter((r) => r && typeof r.id === 'string' && typeof r.slot === 'string').slice(0, PER_MONTH);
    return { month: d.month, used: requests.length, requests };
  } catch { return empty; }
}
function writeSessions(requests) {
  try { localStorage.setItem(SESSIONS_KEY, JSON.stringify({ month: monthStamp(), used: requests.length, requests })); } catch { /* storage blocked: the request lasts until the page closes */ }
}
let sessions = readSessions();
const left = () => Math.max(0, PER_MONTH - sessions.used);

/* ---------------- Saved check results ---------------- */
function reportSummary() {
  const results = Object.values(loadResults() || {}).filter((r) => r && r.status && r.status !== 'none');
  if (!results.length) return null;
  const pass = results.filter((r) => r.status === 'pass').length;
  const issue = results.filter((r) => r.status === 'issue').length;
  return { run: results.length, pass, issue };
}
function reportText(r) {
  const checks = `${r.run} ${r.run === 1 ? 'check' : 'checks'} run`;
  return `${checks}: ${r.pass} working, ${r.issue} ${r.issue === 1 ? 'problem' : 'problems'} found`;
}

/* ---------------- Time slots in the visitor's local time ---------------- */
const fmtDay = new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
const fmtTime = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
const fmtMonth = new Intl.DateTimeFormat(undefined, { month: 'long' });
function zoneName() {
  try { return (Intl.DateTimeFormat().resolvedOptions().timeZone || '').replace(/_/g, ' '); } catch { return ''; }
}
function dayLabel(d) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((new Date(d).setHours(0, 0, 0, 0) - today) / 86400000);
  const date = fmtDay.format(d);
  if (diff === 0) return `Today, ${date}`;
  if (diff === 1) return `Tomorrow, ${date}`;
  return date;
}
/* A stable "taken" pattern, so slots don't reshuffle on every redraw. */
function isTaken(d, i) {
  const seed = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
  return ((seed * 7 + i * 13) % 5) < 2;
}
function buildDays() {
  const now = Date.now();
  const soonest = now + 60 * 60 * 1000; // at least an hour from now
  const days = [];
  for (let offset = 0; days.length < DAYS && offset < 7; offset++) {
    const base = new Date(); base.setHours(0, 0, 0, 0); base.setDate(base.getDate() + offset);
    const slots = SLOT_TIMES.map(([hh, mm], i) => {
      const d = new Date(base); d.setHours(hh, mm, 0, 0);
      return { iso: d.toISOString(), date: d, taken: isTaken(base, i) };
    }).filter((s) => s.date.getTime() >= soonest);
    if (slots.length) days.push({ date: base, slots });
  }
  return days;
}
const slotText = (iso) => { const d = new Date(iso); return `${fmtDay.format(d)} at ${fmtTime.format(d)}`; };

/* ---------------- Form state kept across redraws ---------------- */
const draft = {
  device: savedDevice() || 'phone',
  problem: 'charging',
  tech: 'any',
  type: 'video',
  slot: '',
  attach: true,
  open: false, // the form is folded away once a request exists
};

const label = (arr, id) => arr.find((x) => x.id === id)?.label || '';
const techName = (id) => TECHS.find((t) => t.id === id)?.name || 'First available';

/* ---------------- Rendering ---------------- */
function render() {
  sessions = readSessions();
  if (isMember()) renderMember(); else renderGuest();
  renderTechActions();
}

function renderGuest() {
  app.classList.remove('is-member');
  renderGate(app, {
    feature: 'tech',
    title: 'Book a technician with Plus',
    body: `Plus members get ${PER_MONTH} sessions a month, 20 minutes each, over video or chat. Start the free demo to try booking here: nothing is charged and no one will call you.`,
    onJoin: () => requestAnimationFrame(() => app.querySelector('#book-h')?.focus()),
  });
  closeChat(true);
}

function renderMember() {
  app.classList.add('is-member');
  const n = left();
  const showForm = n > 0 && (draft.open || !sessions.requests.length);
  app.innerHTML = `
    <div class="demo-note tech-demo">
      <span class="plus-mark" aria-hidden="true">+</span>
      <span>You're on the Plus demo. Bookings here are pretend: nothing is sent and no one will call you.</span>
      <button class="btn btn-small btn-line" type="button" data-leave>Turn off demo</button>
    </div>
    <div class="tech-panel">
      <div class="tech-panel-head">
        <h2 id="book-h" class="tech-h2" tabindex="-1">Book a session</h2>
        <p class="tech-left"><strong>${n} of ${PER_MONTH}</strong> sessions left in ${esc(fmtMonth.format(new Date()))}</p>
      </div>
      ${sessions.requests.length ? `<div class="tech-requests">${sessions.requests.map(confirmCard).join('')}</div>` : ''}
      ${showForm ? formHTML() : ''}
      ${n > 0 && !showForm ? `<div class="row tech-more"><button class="btn btn-line" type="button" data-open-form>Book another session</button></div>` : ''}
      ${n === 0 ? `<p class="callout tech-none">You've used both sessions for ${esc(fmtMonth.format(new Date()))}. They come back on the 1st of next month. Cancel a request to free one up.</p>` : ''}
      ${!sessions.requests.length ? `<div class="tech-try"><p>Want to see what a session feels like first?</p><button class="btn btn-line" type="button" data-chat-open>Try the chat demo</button></div>` : ''}
    </div>`;
  wireMember();
}

function formHTML() {
  const report = reportSummary();
  const days = buildDays();
  const mine = new Set(sessions.requests.map((r) => r.slot));
  if (draft.slot && (mine.has(draft.slot) || !days.some((d) => d.slots.some((s) => s.iso === draft.slot && !s.taken)))) draft.slot = '';
  const zone = zoneName();
  return `
    <form class="tech-form" novalidate aria-labelledby="book-h">
      <div class="tech-q">
        <p class="tech-q-l" id="tq-device">Device</p>
        <div class="seg seg-big" role="radiogroup" aria-labelledby="tq-device">
          ${DEVICES.map((d) => `<label><input type="radio" name="device" value="${d.id}"${draft.device === d.id ? ' checked' : ''}><span>${d.label}</span></label>`).join('')}
        </div>
      </div>
      <div class="tech-two">
        <div class="field">
          <label for="tech-problem">What's wrong</label>
          <select id="tech-problem" name="problem">
            ${PROBLEMS.map((p) => `<option value="${p.id}"${draft.problem === p.id ? ' selected' : ''}>${esc(p.label)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="tech-who">Technician</label>
          <select id="tech-who" name="tech">
            <option value="any"${draft.tech === 'any' ? ' selected' : ''}>First available</option>
            ${TECHS.map((t) => `<option value="${t.id}"${draft.tech === t.id ? ' selected' : ''}>${esc(t.name)} (sample)</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="tech-q tech-report">
        ${report
          ? `<label class="check"><input type="checkbox" name="attach"${draft.attach ? ' checked' : ''}> Attach my check report</label>
             <p class="tech-hint">${esc(reportText(report))}. Saved in this browser from the <a href="checks.html">checks page</a>.</p>`
          : `<p class="tech-q-l">Check report</p>
             <p class="tech-hint">No check results are saved in this browser yet. <a href="checks.html">Run the checks</a> first and the technician can see what passed and what didn't.</p>`}
      </div>
      <div class="tech-q">
        <p class="tech-q-l" id="tq-type">Session type</p>
        <div class="seg seg-big tech-seg-2" role="radiogroup" aria-labelledby="tq-type">
          ${TYPES.map((t) => `<label><input type="radio" name="type" value="${t.id}"${draft.type === t.id ? ' checked' : ''}><span>${t.label}</span></label>`).join('')}
        </div>
      </div>
      <fieldset class="tech-slots" aria-describedby="tech-zone">
        <legend class="tech-q-l">Time</legend>
        <p class="tech-hint" id="tech-zone">20 minutes. Times are in your time zone${zone ? ` (${esc(zone)})` : ''}.</p>
        ${days.map((day) => `
          <div class="tech-day" role="group" aria-label="${esc(dayLabel(day.date))}">
            <p class="tech-day-l" aria-hidden="true">${esc(dayLabel(day.date))}</p>
            <div class="tech-slot-row">
              ${day.slots.map((s) => {
                const yours = mine.has(s.iso);
                const off = s.taken || yours;
                const note = yours ? 'Yours' : s.taken ? 'Taken' : '';
                return `<label class="tech-slot${off ? ' is-off' : ''}">
                  <input type="radio" name="slot" value="${esc(s.iso)}"${off ? ' disabled' : ''}${draft.slot === s.iso ? ' checked' : ''}>
                  <span>${esc(fmtTime.format(s.date))}${note ? ` <small>${note}</small>` : ''}</span>
                </label>`;
              }).join('')}
            </div>
          </div>`).join('')}
      </fieldset>
      <p class="err tech-err" id="tech-err" role="alert" hidden>Pick a time for your session.</p>
      <div class="tech-submit">
        <button class="btn btn-accent" type="submit">Request session</button>
        <p class="tech-hint">Demo: requesting doesn't send anything. It uses one of your ${PER_MONTH} sessions on this device, and you can cancel to get it back.</p>
      </div>
    </form>`;
}

function confirmCard(r) {
  const report = r.report && typeof r.report.run === 'number' ? reportText(r.report) : 'Not attached';
  return `
    <article class="tech-confirm" data-req="${esc(r.id)}" aria-labelledby="req-${esc(r.id)}">
      <div class="tech-confirm-top">
        <span class="demo-badge">Demo</span>
        <h3 id="req-${esc(r.id)}" tabindex="-1">Session requested</h3>
      </div>
      <p class="tech-confirm-demo"><strong>Demo: no request was sent and no one will call you.</strong></p>
      <dl class="tech-dl">
        <div><dt>When</dt><dd>${esc(slotText(r.slot))}</dd></div>
        <div><dt>Type</dt><dd>${esc(label(TYPES, r.type) || 'Video')}, 20 minutes</dd></div>
        <div><dt>Device</dt><dd>${esc(label(DEVICES, r.device) || 'Phone')}</dd></div>
        <div><dt>Problem</dt><dd>${esc(label(PROBLEMS, r.problem) || 'Something else')}</dd></div>
        <div><dt>Technician</dt><dd>${esc(techName(r.tech))}${r.tech && r.tech !== 'any' ? ' (sample profile)' : ''}</dd></div>
        <div><dt>Check report</dt><dd>${esc(report)}</dd></div>
      </dl>
      <div class="row">
        <button class="btn btn-line" type="button" data-cancel="${esc(r.id)}">Cancel request</button>
        <button class="btn" type="button" data-chat-open data-problem="${esc(r.problem)}">Open the chat demo</button>
      </div>
    </article>`;
}

function wireMember() {
  app.querySelector('[data-leave]')?.addEventListener('click', () => { leaveDemo(); say('Plus demo turned off.'); });
  app.querySelector('[data-open-form]')?.addEventListener('click', () => {
    draft.open = true;
    renderMember();
    app.querySelector('.tech-form input[name="device"]:checked')?.focus();
  });
  app.querySelectorAll('[data-chat-open]').forEach((b) => b.addEventListener('click', () => openChat(b.dataset.problem, true)));
  app.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => cancel(b.dataset.cancel)));

  const form = app.querySelector('.tech-form');
  if (!form) return;
  form.querySelectorAll('.seg').forEach(initSeg);
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'device') draft.device = t.value;
    else if (t.name === 'problem') draft.problem = t.value;
    else if (t.name === 'tech') draft.tech = t.value;
    else if (t.name === 'type') draft.type = t.value;
    else if (t.name === 'attach') draft.attach = t.checked;
    else if (t.name === 'slot') { draft.slot = t.value; form.querySelector('#tech-err').hidden = true; }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submit(form);
  });
}

function submit(form) {
  const err = form.querySelector('#tech-err');
  if (!draft.slot) {
    err.hidden = false;
    form.querySelector('input[name="slot"]:not(:disabled)')?.focus();
    return;
  }
  if (left() <= 0) { render(); return; }
  const report = draft.attach ? reportSummary() : null;
  const req = {
    id: `r${Date.now().toString(36)}`,
    device: draft.device,
    problem: draft.problem,
    tech: draft.tech,
    type: draft.type,
    slot: draft.slot,
    report,
    at: new Date().toISOString(),
  };
  writeSessions([...sessions.requests, req]);
  draft.slot = '';
  draft.open = false;
  render();
  say(`Demo session requested for ${slotText(req.slot)}. Nothing was sent. ${left()} of ${PER_MONTH} sessions left.`);
  openChat(req.problem, false);
  const card = app.querySelector(`[data-req="${CSS.escape(req.id)}"]`);
  card?.querySelector('h3')?.focus();
  card?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function cancel(id) {
  writeSessions(sessions.requests.filter((r) => r.id !== id));
  render();
  say(`Request cancelled. ${left()} of ${PER_MONTH} sessions left.`);
  app.querySelector('#book-h')?.focus();
}

/* The Book buttons on the sample profiles (members) or a note (guests). */
function renderTechActions() {
  const member = isMember();
  list.querySelectorAll('.tech-card').forEach((card) => {
    const slot = card.querySelector('[data-tech-act]');
    const t = TECHS.find((x) => x.id === card.dataset.tech);
    if (!slot || !t) return;
    if (member) {
      slot.innerHTML = `<button class="btn btn-small btn-line" type="button">Book with ${esc(t.name)}</button>`;
      slot.querySelector('button').addEventListener('click', () => {
        draft.tech = t.id;
        draft.open = true;
        renderMember();
        const sel = app.querySelector('#tech-who');
        const target = sel || app.querySelector('#book-h');
        target.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        target.focus({ preventScroll: true });
        if (sel) say(`${t.name} selected. Pick a time to request a session.`);
      });
    } else {
      slot.innerHTML = `<p class="tech-act-note"><span class="plus-mark" aria-hidden="true">+</span> Booking needs Plus</p>`;
    }
  });
}

/* ---------------- Demo chat (in memory only) ---------------- */
const messages = []; // { from: 'tech' | 'you', html }
let lastGreet = '';
const timers = new Set();

const T = (symptom) => `troubleshoot.html#symptom=${symptom}`;
const REPLIES = [
  { re: /swoll|swell|bulg|puff/, text: `A swollen battery is the one thing not to fix on a call. Stop using and charging it, keep it away from heat, and take it to a repair shop. The <a href="${T('swollen')}">swollen battery steps</a> explain why.` },
  { re: /water|wet|liquid|spill|rain|sink|toilet|drink/, text: `Switch it off now and don't charge it until it has dried for at least 48 hours. Skip the rice, it doesn't help. Follow <a href="${T('water')}">the steps for a wet device</a>, and in a real session I'd check the ports and speakers with you.` },
  { re: /charg|cable|plug|port|adapter/, text: `Most charging faults are lint packed into the port. Power off, look inside with a torch and gently clear it with a wooden toothpick, then try a different cable. The <a href="${T('not-charging')}">charging troubleshooter</a> walks through the rest.` },
  { re: /batter|drain|dies|percent|lasts?\b/, text: `Start with the battery health reading in settings: under about 80% it's due for a swap. The <a href="${T('battery-drain')}">battery drain steps</a> find apps that eat power, and the <a href="guides.html?q=battery">battery guides</a> show the replacement.` },
  { re: /screen|display|crack|touch|flicker|lines|pixel/, text: `Run the screen and touch checks first so we can see dead zones or stuck pixels. Then the <a href="${T('screen')}">screen troubleshooter</a> tells you if it's a settings issue or the panel, and the <a href="guides.html?q=screen">screen guides</a> cover the swap.` },
  { re: /speaker|sound|audio|crackl|volume|mic|hear/, text: `Try the speaker check at a few volumes. Crackling at all volumes usually means a damaged speaker, while silence is often a setting or a blocked grille. The <a href="${T('sound')}">sound troubleshooter</a> narrows it down.` },
  { re: /slow|lag|freez|hang|stuck|storage|full/, text: `Check free storage first: below about 10% free, most devices slow right down. Restart, update, and remove apps you don't use. The <a href="${T('slow')}">slow device steps</a> go further.` },
  { re: /wi-?fi|wireless|internet|bluetooth|network|router|connect/, text: `Forget the network and join it again, then restart the router. If other devices connect fine, the <a href="${T('wifi')}">Wi-Fi and Bluetooth steps</a> help you rule out settings before hardware.` },
  { re: /^(hi|hello|hey|hiya|good (morning|afternoon|evening))\b/, text: 'Hi. Tell me what your device is doing, for example "my phone won\'t charge" or "the screen flickers".' },
  { re: /thank|cheers|great|perfect/, text: 'Glad that helps. In a real session I\'d stay on while you try it. Anything else?' },
];
const FALLBACK = `I'm a demo, so I only know a few topics: battery, charging, screen, water, speaker, slow and Wi-Fi. Try one of those words, or use the <a href="troubleshoot.html">troubleshooter</a> and <a href="guides.html">repair guides</a>.`;

function replyFor(text) {
  const t = text.toLowerCase();
  return (REPLIES.find((r) => r.re.test(t)) || { text: FALLBACK }).text;
}

const GREET = {
  charging: 'charging', battery: 'battery life', screen: 'the screen', water: 'liquid damage', sound: 'sound',
  camera: 'the camera', keyboard: 'the keyboard or trackpad', slow: 'speed', wifi: 'Wi-Fi or Bluetooth',
};

function bubble(m) {
  const who = m.from === 'you' ? 'You' : 'Technician (demo)';
  return `<p class="bubble${m.from === 'you' ? ' you' : ''}"><span class="sr">${who}: </span>${m.html}</p>`;
}

function openChat(problem, focus) {
  if (!isMember()) return;
  if (chatEl.hidden || !chatEl.childElementCount) {
    chatEl.innerHTML = `
      <div class="chat-head">
        <p id="tech-chat-h">Demo chat: replies are pre-written, not a real technician.</p>
        <button class="btn btn-small btn-line" type="button" data-chat-close>Close</button>
      </div>
      <div class="chat-log tech-log" role="log" aria-live="polite" aria-relevant="additions" aria-labelledby="tech-chat-h"></div>
      <p class="tech-typing" aria-hidden="true" hidden><span></span><span></span><span></span></p>
      <form class="chat-input tech-chat-input" novalidate>
        <label class="sr" for="tech-msg">Message</label>
        <input id="tech-msg" type="text" autocomplete="off" maxlength="400" placeholder="Type a message">
        <button class="btn btn-dark" type="submit">Send</button>
      </form>
      <p class="tech-chat-fine">Messages stay on this page and disappear when you leave. Nothing is saved or sent.</p>`;
    chatEl.hidden = false;
    const log = chatEl.querySelector('.tech-log');
    log.innerHTML = messages.map(bubble).join('');
    chatEl.querySelector('[data-chat-close]').addEventListener('click', () => {
      closeChat(false);
      (app.querySelector('[data-chat-open]') || app.querySelector('#book-h'))?.focus();
    });
    chatEl.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = chatEl.querySelector('#tech-msg');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      input.value = '';
      send(text);
    });
  }
  if (!messages.length || (problem && problem !== lastGreet)) {
    lastGreet = problem || '';
    const topic = GREET[problem];
    addMessage('tech', topic
      ? `Hi, this is the demo chat for your session about ${topic}. What's happening right now?`
      : 'Hi, this is the demo chat. Tell me what your device is doing and I\'ll point you to the right steps.');
  }
  if (focus) {
    chatEl.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    chatEl.querySelector('#tech-msg').focus({ preventScroll: true });
  }
}

function closeChat(wipe) {
  timers.forEach(clearTimeout); timers.clear();
  chatEl.hidden = true;
  chatEl.innerHTML = '';
  if (wipe) { messages.length = 0; lastGreet = ''; }
}

function addMessage(from, html) {
  const m = { from, html };
  messages.push(m);
  const log = chatEl.querySelector('.tech-log');
  if (!log) return;
  log.insertAdjacentHTML('beforeend', bubble(m));
  log.scrollTop = log.scrollHeight;
}

let pending = 0;
function send(text) {
  addMessage('you', esc(text));
  const reply = replyFor(text);
  const delay = prefersReducedMotion() ? 0 : 600 + Math.round(Math.random() * 300);
  const typing = chatEl.querySelector('.tech-typing');
  pending++;
  if (typing) typing.hidden = false;
  const id = setTimeout(() => {
    timers.delete(id);
    pending--;
    if (chatEl.hidden) return;
    const tp = chatEl.querySelector('.tech-typing');
    if (tp && pending <= 0) tp.hidden = true;
    addMessage('tech', reply);
  }, delay);
  timers.add(id);
}

/* ---------------- Start, and keep in sync ---------------- */
render();
onPlanChange(render);
window.addEventListener('storage', (e) => {
  if (e.key === SESSIONS_KEY || e.key === RESULTS_KEY) {
    if (isMember()) render();
  }
});
