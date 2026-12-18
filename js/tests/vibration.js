/**
 * Vibration motor — buzz in a pattern and ask whether it was felt.
 * The Vibration API isn't available on iPhone or iPad, or on most laptops.
 */

const PATTERN = [200, 120, 200, 120, 600]; // buzz, pause, buzz, pause, long buzz (ms)

export default {
  id: 'vibration',
  name: 'Vibration',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 8v8M20 8v8M1.5 10v4M22.5 10v4"/></svg>',
  blurb: 'Buzzes the vibration motor in a short pattern.',
  intro: ['Hold the device in your hand. It will buzz twice, then once for longer.'],
  detects: ['A vibration motor that doesn\'t buzz, or buzzes weakly'],
  misses: ['Haptic feedback quality on taps and keyboard presses'],
  instead: 'On iPhone, turn on Settings > Sounds & Haptics > Haptics, then flip the silent switch or Action button to feel it buzz.',
  support(env) {
    if ('vibrate' in navigator && env.type !== 'laptop') return { ok: true };
    return {
      ok: false,
      reason: env.apple
        ? 'iPhones and iPads don\'t let websites use the vibration motor, in any browser.'
        : 'This device or browser doesn\'t offer vibration to websites (most laptops have no vibration motor).',
    };
  },

  async run(ui) {
    ui.body.innerHTML = '<p class="q">Buzzing…</p>';
    const started = navigator.vibrate(PATTERN);
    ui.onClose(() => navigator.vibrate(0));
    if (!started) {
      ui.finish('blocked', ui.env.framed
        ? 'The browser refused to vibrate, probably because this page is inside a preview frame. Open the app from its own web address.'
        : 'The browser refused to vibrate. Check that vibration isn\'t turned off in your sound settings or a battery saver mode.');
      return;
    }
    for (;;) {
      const a = await ui.choose('Did you feel it buzz?', [
        { label: 'Yes', value: 'pass', kind: 'dark' },
        { label: 'No', value: 'issue' },
        { label: 'Buzz again', value: 'again' },
      ]);
      if (a === 'again') { navigator.vibrate(PATTERN); continue; }
      ui.finish(a, a === 'pass'
        ? 'The vibration motor works.'
        : 'No buzz felt. Check vibration is on in sound settings and battery saver is off. If it still doesn\'t buzz, the motor or its connector may be faulty.');
      return;
    }
  },
};
