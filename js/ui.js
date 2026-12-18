/**
 * ui.js: tiny DOM helpers shared by every module.
 * No framework: we build HTML strings and turn them into elements.
 */

/** Escape text before putting it inside an HTML string (prevents broken markup and XSS). */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

/** Turn an HTML string into a single element. */
export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/** Make a button element with a click handler. */
export function button({ label, kind = '', onClick, small = false }) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `btn ${kind ? 'btn-' + kind : ''} ${small ? 'btn-small' : ''}`.trim();
  b.textContent = label;
  if (onClick) b.addEventListener('click', onClick);
  return b;
}

/** A list (<ul>) from an array of strings. */
export const list = (items, cls = '') =>
  `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Human labels for each result status. Used on cards, in the runner and in the report. */
export const STATUS = {
  none: 'Not run',
  pass: 'Working',
  issue: 'Problem found',
  blocked: 'Blocked',
  unsupported: 'Not supported here',
};

/** Wait for `ms` milliseconds. */
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Explain why getUserMedia (camera / microphone) failed, in plain words.
 * Returns { status, note } ready to pass to ui.finish().
 */
export function mediaError(err, what, env) {
  const name = err?.name || '';
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return {
      status: 'blocked',
      note: env.framed
        ? `Access to the ${what} was blocked. This page is running inside another site's frame (like a preview), which usually isn't allowed to use the ${what}. Open the app from its own web address to run this check.`
        : `Access to the ${what} was blocked. If you didn't see a permission prompt, allow the ${what} for this site in your browser settings (see the FAQ), then try again.`,
    };
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError') {
    return {
      status: env.type === 'laptop' ? 'unsupported' : 'issue',
      note: `No ${what} was found. If this device has one, it may be switched off in settings, covered by a privacy switch, or not working.`,
    };
  }
  if (name === 'NotReadableError' || name === 'AbortError') {
    return {
      status: 'issue',
      note: `The ${what} exists but wouldn't start. Close other apps that might be using it (video calls, camera apps) and try again. If it still fails after a restart, it may be faulty.`,
    };
  }
  return { status: 'issue', note: `The ${what} couldn't start (${name || 'unknown error'}).` };
}
