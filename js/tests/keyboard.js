/**
 * Keyboard — press every key and watch it light up on an on-screen layout.
 *
 * How it works: listen for keydown events and read `event.code`, which names
 * the physical key position (e.g. "KeyA") whatever the language layout.
 * Some keys never reach a web page (Fn, some media keys, Windows/Command
 * shortcuts the system grabs first), so they can't be tested here.
 */
import { esc } from '../ui.js';

// [code, label, width]  — a US-style layout; width is relative (1 = normal key).
const ROWS = [
  [['Escape', 'Esc'], ['F1'], ['F2'], ['F3'], ['F4'], ['F5'], ['F6'], ['F7'], ['F8'], ['F9'], ['F10'], ['F11'], ['F12']],
  [['Backquote', '`'], ['Digit1', '1'], ['Digit2', '2'], ['Digit3', '3'], ['Digit4', '4'], ['Digit5', '5'], ['Digit6', '6'], ['Digit7', '7'], ['Digit8', '8'], ['Digit9', '9'], ['Digit0', '0'], ['Minus', '-'], ['Equal', '='], ['Backspace', 'Back', 2]],
  [['Tab', 'Tab', 1.5], ['KeyQ', 'Q'], ['KeyW', 'W'], ['KeyE', 'E'], ['KeyR', 'R'], ['KeyT', 'T'], ['KeyY', 'Y'], ['KeyU', 'U'], ['KeyI', 'I'], ['KeyO', 'O'], ['KeyP', 'P'], ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.5]],
  [['CapsLock', 'Caps', 1.8], ['KeyA', 'A'], ['KeyS', 'S'], ['KeyD', 'D'], ['KeyF', 'F'], ['KeyG', 'G'], ['KeyH', 'H'], ['KeyJ', 'J'], ['KeyK', 'K'], ['KeyL', 'L'], ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'Enter', 2.2]],
  [['ShiftLeft', 'Shift', 2.3], ['KeyZ', 'Z'], ['KeyX', 'X'], ['KeyC', 'C'], ['KeyV', 'V'], ['KeyB', 'B'], ['KeyN', 'N'], ['KeyM', 'M'], ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'Shift', 2.7]],
  [['ControlLeft', 'Ctrl', 1.3], ['MetaLeft', 'Win/⌘', 1.3], ['AltLeft', 'Alt', 1.3], ['Space', 'Space', 6], ['AltRight', 'Alt', 1.3], ['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→']],
];
const ALL = ROWS.flat().map(([code]) => code);

export default {
  id: 'keyboard',
  name: 'Keyboard',
  symptom: 'keyboard',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
  blurb: 'Press every key and see which ones light up, to find dead or stuck keys.',
  intro: [
    'Press each key once. Keys turn green when the computer receives them.',
    'On a phone or tablet this checks a connected keyboard, not the on-screen one.',
  ],
  detects: [
    'Keys that do nothing when pressed',
    'Keys that stay pressed (they stay yellow after you let go)',
    'Keys that type a different key than the one you pressed',
  ],
  misses: [
    'The Fn key and some media or brightness keys, which never reach websites',
    'Shortcuts the system takes first (like Windows key or Cmd+Tab)',
    'Keyboard backlight problems',
  ],
  support: () => ({ ok: true }),

  async run(ui) {
    ui.captureKeys = true; // let Escape be tested instead of closing the sheet
    const hit = new Set();
    const down = new Set();
    const extra = new Set(); // keys outside the drawn layout (numpad, Fn row extras…)

    ui.body.innerHTML = `
      <p><strong id="kb-count">0 of ${ALL.length}</strong> keys tested. <span class="mute">Close with the × button.</span></p>
      <div class="scroll"><div class="kb">
        ${ROWS.map((row) => `<div class="kb-row">${row.map(([code, label, w = 1]) =>
          `<span class="key" data-code="${code}" style="flex-grow:${w}">${esc(label || code)}</span>`).join('')}</div>`).join('')}
      </div></div>
      <p class="mute" id="kb-extra"></p>`;
    const keyEl = (code) => ui.body.querySelector(`[data-code="${code}"]`);
    const count = ui.body.querySelector('#kb-count');
    const extraEl = ui.body.querySelector('#kb-extra');

    const onDown = (e) => {
      // Stop the browser acting on keys (scrolling, Tab focus, Backspace…).
      if (!e.metaKey) e.preventDefault();
      const code = e.code || e.key;
      down.add(code);
      const el = keyEl(code);
      if (el) {
        el.classList.add('down');
        if (!hit.has(code)) { hit.add(code); el.classList.add('hit'); }
        count.textContent = `${hit.size} of ${ALL.length}`;
      } else if (code) {
        extra.add(code);
        extraEl.textContent = `Other keys detected: ${[...extra].join(', ')}`;
      }
    };
    const onUp = (e) => {
      const code = e.code || e.key;
      down.delete(code);
      keyEl(code)?.classList.remove('down');
    };
    document.addEventListener('keydown', onDown, true);
    document.addEventListener('keyup', onUp, true);
    ui.onClose(() => {
      document.removeEventListener('keydown', onDown, true);
      document.removeEventListener('keyup', onUp, true);
    });

    await ui.choose('Press every key, then tell me how it went.', [
      { label: 'I\'m done', value: 'done', kind: 'dark' },
    ]);
    if (ui.closed) return;

    const untested = ALL.filter((c) => !hit.has(c));
    const stuck = [...down];
    if (stuck.length) {
      ui.finish('issue', `These keys still read as held down: ${stuck.join(', ')}. A key stuck down is often debris or a spill under the key.`);
      return;
    }
    if (!untested.length) {
      ui.finish('pass', 'Every key on the layout responded.');
      return;
    }
    const answer = await ui.choose(`${untested.length} keys never lit up. Did you press them?`, [
      { label: 'Yes, they didn\'t work', value: 'issue', kind: 'dark' },
      { label: 'No, I skipped some', value: 'pass' },
    ]);
    ui.finish(answer, answer === 'issue'
      ? `Keys that didn't respond: ${untested.map((c) => c.replace(/^(Key|Digit)/, '')).join(', ')}. Some layouts don't have every key shown (for example a right Alt or the Windows key on a Mac keyboard).`
      : `The ${hit.size} keys you pressed all worked.`);
  },
};
