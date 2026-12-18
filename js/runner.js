/**
 * runner.js — opens one check in a full-screen sheet and gives the check
 * a small toolkit (`ui`) so each test file only contains its own logic.
 *
 * Every check follows the same life cycle:
 *   1. support check   → if the browser can't do it, explain why and stop
 *   2. intro screen    → what it finds, what it can't, a Start button
 *   3. test.run(ui)    → the check itself, which ends with ui.finish(...)
 *   4. result screen   → verdict, note, Run again / Next / Repair help
 */
import { esc, h, button, list, STATUS } from './ui.js';

/**
 * One line shown on every screen of a check that uses the camera or the
 * microphone (set `capturesMedia` on the test). Kept true to the code: the
 * stream is only shown or measured in the page, and every track is stopped
 * by the cleanups below however the check ends.
 */
const PRIVACY_NOTES = {
  camera: 'Stays on this device. Nothing is recorded or uploaded, and the camera switches off when you finish or close this check.',
  microphone: 'Stays on this device. Nothing is uploaded or saved, and the microphone switches off when you finish or close this check.',
};

const CLOSE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

/**
 * @param {object} test   a check from js/tests/
 * @param {object} env    detected device info
 * @param {object} hooks  { onResult(id, result), onNext(), onHelp(symptomId) }
 */
export function openRunner(test, env, hooks) {
  const cleanups = [];   // functions to run on close (stop camera, audio, listeners…)
  const layers = [];     // full-screen layers created by the check
  let closed = false;
  let ended = false;     // true once the check has finished or the sheet has closed

  const root = h(`
    <div class="runner" role="dialog" aria-modal="true" aria-labelledby="run-title">
      <div class="sheet">
        <header class="sheet-head">
          <span class="ico">${test.icon}</span>
          <h2 id="run-title">${esc(test.name)}</h2>
          <button class="x" type="button" aria-label="Close">${CLOSE_ICON}</button>
        </header>
        <div class="sheet-body"></div>
        <div class="sheet-foot"></div>
      </div>
    </div>`);
  const body = root.querySelector('.sheet-body');
  const foot = root.querySelector('.sheet-foot');
  const lastFocus = document.activeElement;

  function close() {
    if (closed) return;
    closed = true;
    ended = true;
    cleanups.splice(0).forEach((fn) => { try { fn(); } catch { /* ignore */ } });
    layers.forEach((l) => l.remove());
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    root.remove();
    document.body.classList.remove('locked');
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('pagehide', close);
    document.removeEventListener('freeze', close);
    lastFocus?.focus?.();
  }

  function onKey(e) {
    // The keyboard check needs Escape as a key to test, so it can switch this off.
    if (e.key === 'Escape' && !layers.length && !ui.captureKeys) close();
  }

  // ---- The toolkit each check receives ----
  const ui = {
    env,
    body,
    captureKeys: false,
    get closed() { return closed; },
    /** True once the check has finished or the sheet has closed: stop work now. */
    get ended() { return ended; },

    /** The "stays on this device" line for camera and microphone checks ('' for others). */
    get privacyNote() {
      const text = PRIVACY_NOTES[test.capturesMedia];
      return text ? `<p class="mute small">${esc(text)} <a href="privacy.html#camera-mic">How this works</a></p>` : '';
    },

    /**
     * Register a cleanup function (always runs, however the check ends:
     * finish, error, close button, Escape, backdrop, or leaving the page).
     * If the check has already ended, for example the sheet was closed while
     * the browser's permission prompt was open, it runs straight away, so a
     * camera or microphone that starts late is still switched off.
     */
    onClose(fn) {
      if (ended) { try { fn(); } catch { /* ignore */ } return; }
      cleanups.push(fn);
    },

    /** Replace the footer with these buttons: [{label, kind, onClick}] */
    actions(btns) {
      foot.replaceChildren(wrapRow(btns.map(button)));
    },

    /** Ask a question in the footer and resolve with the chosen option's value. */
    choose(question, options) {
      return new Promise((resolve) => {
        const q = h(`<p class="ask">${esc(question)}</p>`);
        const row = wrapRow(options.map((o) => button({
          label: o.label, kind: o.kind, onClick: () => resolve(o.value),
        })));
        foot.replaceChildren(q, row);
      });
    },

    /** Create a full-screen layer above everything (for colour and touch tests). */
    layer() {
      const el = document.createElement('div');
      el.className = 'layer';
      document.body.append(el);
      layers.push(el);
      return {
        el,
        remove() {
          el.remove();
          layers.splice(layers.indexOf(el), 1);
        },
      };
    },

    /** End the check: save the result and show the verdict screen. */
    finish(status, note = '') {
      if (ended) return;
      ended = true;
      cleanups.splice(0).forEach((fn) => { try { fn(); } catch { /* ignore */ } });
      const result = { status, note, at: Date.now() };
      hooks.onResult(test.id, result);
      showResult(result);
    },
  };

  function showResult({ status, note }) {
    ui.captureKeys = false;
    body.innerHTML = `
      <div class="verdict"><span class="chip s-${status}">${STATUS[status]}</span></div>
      ${note ? `<p>${esc(note)}</p>` : ''}
      ${status === 'issue' && test.symptom ? '<p class="mute">The troubleshooter can walk you through what to try next.</p>' : ''}
      ${detailsBlock()}`;
    const btns = [];
    if (status === 'issue' && test.symptom) {
      btns.push({ label: 'Get repair help', kind: 'red', onClick: () => { close(); hooks.onHelp(test.symptom); } });
    }
    if (status !== 'unsupported') btns.push({ label: 'Run again', onClick: () => { close(); openRunner(test, env, hooks); } });
    btns.push({ label: 'Next check', kind: 'dark', onClick: () => { close(); hooks.onNext(test.id); } });
    ui.actions(btns);
  }

  function detailsBlock() {
    return `
      <details class="more">
        <summary>What this check can and can't tell you</summary>
        <div class="lists">
          <div><h3>Can find</h3>${list(test.detects)}</div>
          <div><h3>Can't find</h3>${list(test.misses)}</div>
        </div>
      </details>`;
  }

  // ---- Open the sheet ----
  document.body.append(root);
  document.body.classList.add('locked');
  document.addEventListener('keydown', onKey);
  // Leaving the page (or the browser freezing it) closes the check, which
  // stops any camera or microphone it opened.
  window.addEventListener('pagehide', close);
  document.addEventListener('freeze', close);
  root.querySelector('.x').addEventListener('click', close);
  root.addEventListener('click', (e) => { if (e.target === root) close(); });
  root.querySelector('.x').focus();

  const support = test.support(env);
  if (!support.ok) {
    // Not possible in this browser: explain honestly and record it.
    hooks.onResult(test.id, { status: 'unsupported', note: support.reason, at: Date.now() });
    body.innerHTML = `
      <div class="verdict"><span class="chip s-unsupported">${STATUS.unsupported}</span></div>
      <p>${esc(support.reason)}</p>
      ${test.instead ? `<div class="callout"><strong>Try this instead:</strong> ${esc(test.instead)}</div>` : ''}
      ${detailsBlock()}`;
    ui.actions([{ label: 'Next check', kind: 'dark', onClick: () => { close(); hooks.onNext(test.id); } }]);
    return;
  }

  // Intro screen
  body.innerHTML = `
    ${test.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
    ${ui.privacyNote}
    ${env.framed && test.needsPermission ? `<div class="callout">This page is open inside a preview frame. Browsers often block the ${esc(test.needsPermission)} there. If it's blocked, open the app from its own web address.</div>` : ''}
    ${detailsBlock()}`;
  ui.actions([{ label: 'Start', kind: 'dark', onClick: () => runSafely() }]);

  async function runSafely() {
    foot.replaceChildren();
    body.innerHTML = '';
    try {
      await test.run(ui);
    } catch (err) {
      console.error(err);
      ui.finish('issue', `The check stopped unexpectedly (${err?.message || err}). Try again, or try another browser.`);
    }
  }
}

function wrapRow(children) {
  const row = document.createElement('div');
  row.className = 'row';
  row.append(...children);
  return row;
}
