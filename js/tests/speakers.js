/**
 * Speakers — play test tones on the left, right and both channels.
 *
 * How it works: the Web Audio API makes a pure tone with an oscillator and
 * a StereoPannerNode sends it hard left or hard right. A slow sweep from
 * low to high notes helps reveal rattling or buzzing. The person listens.
 */

export default {
  id: 'speakers',
  name: 'Speakers',
  symptom: 'sound',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  blurb: 'Plays tones on the left, right and both sides to check each speaker.',
  intro: [
    'Turn the volume up to about half and take off any headphones (or keep them on to test the headphones instead).',
    'You\'ll hear a tone on the left, then the right, then a sweep from low to high.',
  ],
  detects: [
    'A speaker that\'s silent, very quiet or crackly',
    'Left and right channels that are swapped or missing',
    'Rattles and buzzing at certain notes (during the sweep)',
  ],
  misses: [
    'Whether sound is muted by hardware switches or system settings (it just sounds silent)',
    'The earpiece speaker used for phone calls on most phones',
    'Speaker problems at very high volume',
  ],
  support() {
    return (window.AudioContext || window.webkitAudioContext)
      ? { ok: true }
      : { ok: false, reason: 'This browser can\'t generate sound for testing.', instead: 'Play a song or video and listen for each side.' };
  },

  async run(ui) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx(); // created inside the Start click, so browsers allow playback
    ui.onClose(() => ctx.close());
    if (ctx.state === 'suspended') await ctx.resume();

    // Many phones have one main speaker, so "left" and "right" both come out of it.
    const phoneNote = ui.env.type === 'phone'
      ? '<p class="mute">Most phones have one main speaker at the bottom, so left and right may sound the same unless you hold it sideways or use headphones.</p>'
      : '';

    /** Play a tone. pan: -1 left, 1 right, 0 both. sweep: glide 120 Hz → 2 kHz. */
    function tone({ pan = 0, sweep = false, seconds = 1.2 }) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(sweep ? 120 : 440, now);
      if (sweep) osc.frequency.exponentialRampToValueAtTime(2000, now + seconds);
      // Fade in and out to avoid clicks.
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.05);
      gain.gain.setValueAtTime(0.35, now + seconds - 0.1);
      gain.gain.linearRampToValueAtTime(0, now + seconds);
      let node = osc.connect(gain);
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = pan;
        node = node.connect(p);
      }
      node.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + seconds);
      return new Promise((r) => { osc.onended = r; });
    }

    const steps = [
      { label: 'Left', opts: { pan: -1 }, q: 'Did you hear the tone, from the left side?' },
      { label: 'Right', opts: { pan: 1 }, q: 'Did you hear the tone, from the right side?' },
      { label: 'Sweep', opts: { sweep: true, seconds: 4 }, q: 'Was the sweep smooth, without crackling, rattling or cutting out?' },
    ];
    const problems = [];

    for (const step of steps) {
      let answer = 'replay';
      while (answer === 'replay') {
        ui.body.innerHTML = `<p class="q">Playing: ${step.label}</p>${phoneNote}`;
        ui.actions([]);
        await tone(step.opts);
        if (ui.closed) return;
        answer = await ui.choose(step.q, [
          { label: 'Yes', value: 'yes', kind: 'dark' },
          { label: 'No', value: 'no' },
          { label: 'Play again', value: 'replay' },
        ]);
      }
      if (answer === 'no') problems.push(step.label);
    }

    if (!problems.length) {
      ui.finish('pass', 'Both channels played clearly and the sweep was clean.');
    } else {
      ui.finish('issue', `Problem with: ${problems.join(', ')}. Check the volume, mute switch and that no Bluetooth device is connected, then run it again. If it's still wrong, the speaker may be blocked or damaged.`);
    }
  },
};
