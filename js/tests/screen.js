/**
 * Screen colours — find dead or stuck pixels, lines and uneven backlight.
 *
 * How it works: fill the whole screen with solid colours one at a time.
 * A dead pixel stays black on white; a stuck pixel stays one colour on
 * black; backlight bleed shows as bright patches near the edges on black.
 * The browser can't see pixels on the physical panel, so the person judges.
 */
import { sleep } from '../ui.js';

const COLOURS = [
  ['#ff0000', 'Red'],
  ['#00ff00', 'Green'],
  ['#0000ff', 'Blue'],
  ['#ffffff', 'White: look for dark dots'],
  ['#000000', 'Black: look for bright dots or glowing edges'],
  ['linear-gradient(90deg,#000,#fff)', 'Gradient: look for lines or bands'],
];

export default {
  id: 'screen',
  name: 'Screen colours',
  symptom: 'screen',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8h2M7 12h2"/></svg>',
  blurb: 'Fills the screen with solid colours to show dead pixels, lines and patches.',
  intro: [
    'Your screen will fill with six colours, one after another. Tap or press any key to move to the next one.',
    'Turn brightness up and look closely, especially at the corners and edges.',
  ],
  detects: [
    'Dead pixels (always dark) and stuck pixels (always one colour)',
    'Lines, bands or coloured patches across the display',
    'Backlight bleed and uneven brightness on dark screens',
  ],
  misses: [
    'Problems in the touch layer (use the touch grid check)',
    'Faults that only appear when the device is warm or bent',
    'Damage under a part of the screen hidden by a notch or camera cut-out',
  ],
  support: () => ({ ok: true }),

  async run(ui) {
    const layer = ui.layer();
    const el = layer.el;
    // Ask for real fullscreen so browser bars don't hide the edges. Many
    // phones (iPhone) and preview frames refuse; the layer still covers the page.
    try { await el.requestFullscreen?.({ navigationUI: 'hide' }); } catch { /* fine */ }

    const hint = document.createElement('div');
    hint.className = 'layer-hint';
    el.append(hint);

    // Step through the colours; resolve when the last one is dismissed.
    await new Promise((resolve) => {
      let i = 0;
      const show = async () => {
        const [bg, label] = COLOURS[i];
        el.style.background = bg;
        hint.textContent = `${i + 1} of ${COLOURS.length} · ${label}`;
        hint.style.opacity = '1';
        await sleep(1400);
        hint.style.opacity = '0'; // hide the label so it doesn't cover pixels
      };
      const next = () => {
        i += 1;
        if (i >= COLOURS.length) { cleanup(); resolve(); } else show();
      };
      const onKey = (e) => { e.preventDefault(); if (e.key === 'Escape') i = COLOURS.length - 1; next(); };
      const cleanup = () => {
        el.removeEventListener('pointerup', next);
        document.removeEventListener('keydown', onKey, true);
      };
      el.addEventListener('pointerup', next);
      document.addEventListener('keydown', onKey, true);
      ui.onClose(cleanup);
      show();
    });

    if (document.fullscreenElement) await document.exitFullscreen?.().catch(() => {});
    layer.remove();
    if (ui.closed) return;

    ui.body.innerHTML = '<p>Think back over the six screens.</p>';
    const answer = await ui.choose(
      'Did you see dots that stayed one colour, lines, dark patches, or glowing edges?',
      [
        { label: 'No, it looked clean', value: 'pass', kind: 'dark' },
        { label: 'Yes, I saw something', value: 'issue' },
      ],
    );
    ui.finish(answer, answer === 'pass'
      ? 'No dead pixels, lines or patches spotted.'
      : 'You spotted marks on the display. One or two stuck pixels are often harmless; lines, spreading patches or ink-like blotches usually mean the display panel is damaged.');
  },
};
