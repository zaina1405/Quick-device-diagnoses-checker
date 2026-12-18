/**
 * Speaker + mic loopback — the device listens to itself.
 *
 * How it works: we measure the room's background noise for a second, then
 * play five tones (400 Hz to 5 kHz) through the speaker while the microphone
 * listens. An AnalyserNode turns the mic signal into a spectrum (FFT), and we
 * compare how loud each tone's frequency is against the quiet baseline.
 * A healthy speaker and mic pair shows each tone well above the noise.
 *
 * Browser audio processing (echo cancellation, noise suppression, auto gain)
 * is built to REMOVE exactly this kind of speaker sound, so we ask for it to
 * be switched off. Some browsers (notably Safari on iPhone) may keep some of
 * it on, which can make the result look weaker than it is.
 *
 * Privacy: the microphone signal is only turned into numbers in memory.
 * Nothing is recorded, saved or sent. The track is stopped and the
 * AudioContext closed however the check ends (see ui.onClose).
 */
import { mediaError, sleep, esc } from '../ui.js';

const TONES = [400, 800, 1500, 3000, 5000]; // Hz: from low-mid to the "s" sounds of speech
const PASS_DB = 12;  // a tone this far above the background counts as clearly heard
const WEAK_DB = 6;   // below this, the tone was effectively not heard

export default {
  id: 'loopback',
  name: 'Speaker + mic loopback',
  symptom: 'sound',
  needsPermission: 'microphone',
  capturesMedia: 'microphone',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v4h3l4 3V7L6 10z"/><path d="M14 9.5a3.5 3.5 0 0 1 0 5"/><rect x="17" y="5" width="4" height="8" rx="2"/><path d="M19 13v3"/></svg>',
  blurb: 'Plays tones and listens with the microphone, so the device tests its own speaker and mic.',
  intro: [
    'Put the device on a table in a quiet room, take off its case if it covers the speaker or mic, and unplug headphones.',
    'Turn the volume up to about three quarters. You\'ll hear five short beeps. Stay quiet while they play.',
  ],
  detects: [
    'A speaker or microphone that is dead or very weak',
    'Muffled sound at certain pitches, often from a blocked grille or water damage',
    'Problems with no need for you to judge by ear',
  ],
  misses: [
    'Which part is faulty when the result is bad (speaker or mic): run the Speakers and Microphone checks to tell them apart',
    'The earpiece speaker used for calls, and the other microphones on the device',
    'Sound quality at full volume',
  ],
  instead: 'Record a voice memo with the built-in recorder app while a song plays from the speaker, then play the memo back.',
  support() {
    const ok = navigator.mediaDevices?.getUserMedia && (window.AudioContext || window.webkitAudioContext);
    return ok
      ? { ok: true }
      : { ok: false, reason: 'This browser can\'t use the microphone and generate sound at the same time. Microphone access also needs a secure (https) address.' };
  },

  async run(ui) {
    ui.body.innerHTML = `<p>Waiting for microphone permission…</p>${ui.privacyNote}`;
    let stream;
    try {
      // Turn off the processing that is designed to cancel out speaker sound.
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch (err) {
      const r = mediaError(err, 'microphone', ui.env);
      ui.finish(r.status, r.note);
      return;
    }
    ui.onClose(() => stream.getTracks().forEach((t) => t.stop())); // runs now if already closed
    if (ui.ended) return;

    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    ui.onClose(() => ctx.close());
    if (ctx.state === 'suspended') await ctx.resume();
    if (ui.ended) return;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 4096;               // ~11 Hz per bin at 48 kHz: fine enough to find each tone
    analyser.smoothingTimeConstant = 0;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const spectrum = new Float32Array(analyser.frequencyBinCount);
    const binOf = (hz) => Math.round(hz / (ctx.sampleRate / analyser.fftSize));

    /** Average level (dB) near each tone's frequency, sampled for `ms` milliseconds. */
    async function listen(ms) {
      const sums = TONES.map(() => 0);
      let frames = 0;
      const end = performance.now() + ms;
      while (performance.now() < end && !ui.ended) {
        analyser.getFloatFrequencyData(spectrum);
        TONES.forEach((hz, i) => {
          const b = binOf(hz);
          let peak = -Infinity;
          for (let k = b - 3; k <= b + 3; k++) peak = Math.max(peak, spectrum[k] ?? -Infinity);
          sums[i] += Number.isFinite(peak) ? peak : -140;
        });
        frames++;
        await sleep(40);
      }
      return sums.map((s) => s / Math.max(frames, 1));
    }

    function beep(hz, seconds) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.5, now + 0.04);
      gain.gain.setValueAtTime(0.5, now + seconds - 0.06);
      gain.gain.linearRampToValueAtTime(0, now + seconds);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + seconds);
    }

    ui.body.innerHTML = `
      <p class="q" id="lb-step">Measuring background noise… stay quiet</p>
      <div class="readout" id="lb-out">${TONES.map((hz) => `<div><b data-hz="${hz}">–</b><span>${hz >= 1000 ? hz / 1000 + ' kHz' : hz + ' Hz'}</span></div>`).join('')}</div>
      <p class="mute">Numbers show how far each beep rose above the background noise, in decibels (dB). ${PASS_DB} dB or more is a clear pass.</p>
      ${ui.privacyNote}`;
    const step = ui.body.querySelector('#lb-step');

    await sleep(300);
    const noise = await listen(1000);
    const rise = [];
    for (let i = 0; i < TONES.length && !ui.ended; i++) {
      step.textContent = `Playing beep ${i + 1} of ${TONES.length}…`;
      beep(TONES[i], 0.9);
      await sleep(150);                       // skip the fade-in
      const level = await listen(600);
      rise[i] = Math.max(0, level[i] - noise[i]);
      const cell = ui.body.querySelector(`[data-hz="${TONES[i]}"]`);
      cell.textContent = `+${Math.round(rise[i])}`;
      cell.style.color = rise[i] >= PASS_DB ? 'var(--ok)' : rise[i] >= WEAK_DB ? 'var(--warn)' : 'var(--red)';
      await sleep(250);
    }
    if (ui.ended) return;

    const heard = rise.filter((r) => r >= PASS_DB).length;
    const missed = TONES.filter((_, i) => rise[i] < WEAK_DB).map((hz) => (hz >= 1000 ? `${hz / 1000} kHz` : `${hz} Hz`));
    step.textContent = 'Done';

    if (heard >= 4) {
      ui.finish('pass', `The microphone clearly heard ${heard} of ${TONES.length} beeps from the speaker.`);
    } else if (heard === 0 && missed.length === TONES.length) {
      ui.finish('issue', 'The microphone heard none of the beeps. Check the volume isn\'t muted, then run the Speakers and Microphone checks to find which part is failing.');
    } else {
      ui.finish('issue', `Only ${heard} of ${TONES.length} beeps came through clearly${missed.length ? ` (missed: ${esc(missed.join(', '))})` : ''}. A blocked speaker grille or mic hole is the usual cause: clean both gently with a soft dry brush and try again.`);
    }
  },
};
