/**
 * Microphone — live level meter plus an optional record-and-play-back.
 *
 * How it works: getUserMedia gives an audio stream; an AnalyserNode reads
 * its loudness about 60 times a second and drives a meter. If the level
 * jumps when the person speaks, the mic works. A 3-second recording played
 * back reveals muffled or crackly sound. Nothing is uploaded or saved.
 *
 * Privacy: the stream is only measured in memory. The optional clip is an
 * in-memory Blob played back on this page; it is never uploaded or stored,
 * and its URL is revoked when the check ends. Every track is stopped and
 * the AudioContext closed however the check ends (see ui.onClose).
 */
import { mediaError } from '../ui.js';

const THRESHOLD = 0.12; // level (0–1) that counts as "heard something"

export default {
  id: 'microphone',
  name: 'Microphone',
  symptom: 'mic',
  needsPermission: 'microphone',
  capturesMedia: 'microphone',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  blurb: 'Shows a live sound meter and lets you record yourself for 3 seconds.',
  intro: [
    'Your browser will ask to use the microphone. Allow it, then talk or clap and watch the meter move.',
    'Nothing is recorded unless you press the record button, and that recording stays on this device.',
  ],
  detects: [
    'A microphone that picks up nothing at all',
    'Very low levels (often a blocked mic hole)',
    'Muffled, crackly or distorted sound (on playback)',
  ],
  misses: [
    'Which of several microphones is faulty (phones have 2 to 4 and the browser picks one)',
    'Problems that only happen during phone calls or in one app',
  ],
  support() {
    return navigator.mediaDevices?.getUserMedia
      ? { ok: true }
      : { ok: false, reason: 'This browser doesn\'t allow websites to use the microphone. Microphone access also needs a secure (https) address.', instead: 'Record a voice memo with your device\'s built-in recorder app and play it back.' };
  },

  async run(ui) {
    ui.body.innerHTML = `<p>Waiting for microphone permission…</p>${ui.privacyNote}`;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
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
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const data = new Float32Array(analyser.fftSize);

    ui.body.innerHTML = `
      <p class="q">Say something or clap</p>
      <div class="meter" aria-hidden="true"><i id="mic-bar"></i></div>
      <div class="readout"><div><b id="mic-peak">0%</b><span>Loudest so far</span></div></div>
      <div id="mic-play"></div>
      ${ui.privacyNote}`;
    const bar = ui.body.querySelector('#mic-bar');
    const peakEl = ui.body.querySelector('#mic-peak');
    let peak = 0;
    let frame;

    // Read the waveform, compute its RMS (average loudness), scale it for the meter.
    const tick = () => {
      analyser.getFloatTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
      const level = Math.min(1, Math.sqrt(sum / data.length) * 4);
      bar.style.width = `${Math.round(level * 100)}%`;
      if (level > peak) { peak = level; peakEl.textContent = `${Math.round(peak * 100)}%`; }
      frame = requestAnimationFrame(tick);
    };
    tick();
    ui.onClose(() => cancelAnimationFrame(frame));

    // Optional: record 3 seconds and play it back (needs MediaRecorder).
    const canRecord = 'MediaRecorder' in window;
    const record = () => new Promise((resolve) => {
      const rec = new MediaRecorder(stream);
      let chunks = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      ui.onClose(() => { if (rec.state !== 'inactive') rec.stop(); });
      rec.onstop = () => {
        if (ui.ended) { chunks = []; resolve(); return; }   // closed mid-recording: throw the clip away
        const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
        chunks = [];
        const box = ui.body.querySelector('#mic-play');
        box.innerHTML = '<p>Your recording (stays on this device):</p>';
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.src = url;
        box.append(audio);
        // When the check ends, stop playback and drop the clip from memory.
        ui.onClose(() => { audio.pause(); audio.removeAttribute('src'); audio.load(); URL.revokeObjectURL(url); });
        audio.play().catch(() => {});
        resolve();
      };
      rec.start();
      setTimeout(() => rec.state !== 'inactive' && rec.stop(), 3000);
    });

    const ask = async () => {
      const options = [
        { label: 'The meter moves', value: 'pass', kind: 'dark' },
        { label: 'It barely moves', value: 'issue' },
      ];
      if (canRecord) options.splice(1, 0, { label: 'Record 3 seconds', value: 'record' });
      const answer = await ui.choose('Talk normally. Does the meter jump when you speak?', options);
      if (answer === 'record') {
        ui.actions([]);
        ui.body.querySelector('#mic-play').innerHTML = '<p>Recording… keep talking.</p>';
        await record();
        if (ui.ended) return null;
        return ask();
      }
      return answer;
    };
    const answer = await ask();
    if (ui.ended) return;

    if (answer === 'pass') {
      ui.finish('pass', `The microphone picks up sound (loudest level ${Math.round(peak * 100)}%).`);
    } else {
      ui.finish('issue', peak < THRESHOLD
        ? 'The microphone picked up almost nothing. Remove the case, gently clean the mic holes with a soft dry brush, and check no other app is using it.'
        : 'The microphone works but sounds weak or unclear. A blocked mic hole or water damage are the usual causes.');
    }
  },
};
