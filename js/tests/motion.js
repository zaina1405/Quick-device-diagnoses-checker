/**
 * Motion sensors — accelerometer and gyroscope via DeviceMotion and
 * DeviceOrientation events, shown as a bubble level.
 *
 * iPhone and iPad need an explicit permission (DeviceMotionEvent.requestPermission)
 * that can only be asked from a tap. Most laptops have no motion sensors,
 * so "no readings" there is normal, not a fault.
 */

export default {
  id: 'motion',
  name: 'Motion sensors',
  needsPermission: 'motion sensors',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 0 6M21 9a9 9 0 0 1 0 6"/></svg>',
  blurb: 'Tilt the device and watch a bubble level to test auto-rotate sensors.',
  intro: [
    'Hold the device flat, then tilt it slowly in every direction. The red bubble should follow smoothly.',
    'These sensors power auto-rotate, step counting and games.',
  ],
  detects: [
    'Accelerometer and gyroscope that give no readings',
    'Readings that are stuck, jumpy or very off when the device is flat',
  ],
  misses: [
    'Compass (magnetometer) accuracy',
    'Whether auto-rotate is turned off in settings (check the rotation lock)',
    'Sensors on laptops, which usually don\'t have any',
  ],
  support() {
    return 'DeviceMotionEvent' in window || 'DeviceOrientationEvent' in window
      ? { ok: true }
      : { ok: false, reason: 'This browser doesn\'t support motion sensors.', instead: 'Turn auto-rotate on and check the screen turns when you rotate the device.' };
  },

  async run(ui) {
    // iOS 13+: must ask permission from a user gesture. The Start tap counts.
    const needsAsk = typeof window.DeviceMotionEvent?.requestPermission === 'function';
    if (needsAsk) {
      try {
        const res = await DeviceMotionEvent.requestPermission();
        await window.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
        if (res !== 'granted') {
          ui.finish('blocked', 'Motion access was not allowed. On iPhone and iPad you can reset this by closing the tab and opening the app again.');
          return;
        }
      } catch {
        ui.finish('blocked', ui.env.framed
          ? 'Motion access was blocked because this page is inside a preview frame. Open the app from its own web address to run this check.'
          : 'Motion access was blocked by the browser.');
        return;
      }
    }

    ui.body.innerHTML = `
      <div class="level" aria-hidden="true"><i id="bubble"></i></div>
      <div class="readout">
        <div><b id="m-beta">–</b><span>Front/back tilt</span></div>
        <div><b id="m-gamma">–</b><span>Left/right tilt</span></div>
        <div><b id="m-acc">–</b><span>Gravity (m/s²)</span></div>
      </div>
      <p class="mute" id="m-status">Waiting for sensor readings…</p>`;
    const $ = (id) => ui.body.querySelector(id);
    const bubble = $('#bubble');
    let got = false;
    let minB = Infinity; let maxB = -Infinity; let minG = Infinity; let maxG = -Infinity;

    const onOrient = (e) => {
      if (e.beta == null) return;
      got = true;
      const b = e.beta; const g = e.gamma;
      minB = Math.min(minB, b); maxB = Math.max(maxB, b);
      minG = Math.min(minG, g); maxG = Math.max(maxG, g);
      $('#m-beta').textContent = `${Math.round(b)}°`;
      $('#m-gamma').textContent = `${Math.round(g)}°`;
      // Map ±45° of tilt onto the bubble's travel (±76 px inside a 180 px circle).
      const clamp = (v) => Math.max(-76, Math.min(76, (v / 45) * 76));
      bubble.style.transform = `translate(${clamp(g)}px, ${clamp(b)}px)`;
    };
    const onMotion = (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x == null) return;
      got = true;
      $('#m-acc').textContent = Math.hypot(a.x, a.y, a.z).toFixed(1);
    };
    addEventListener('deviceorientation', onOrient);
    addEventListener('devicemotion', onMotion);
    ui.onClose(() => {
      removeEventListener('deviceorientation', onOrient);
      removeEventListener('devicemotion', onMotion);
    });

    // Give the sensors 3 seconds to report anything at all.
    await new Promise((r) => setTimeout(r, 3000));
    if (ui.closed) return;
    if (!got) {
      if (ui.env.type === 'laptop') {
        ui.finish('unsupported', 'No motion readings. Most laptops and desktops have no motion sensors, so this is normal.');
      } else if (ui.env.framed) {
        ui.finish('blocked', 'No motion readings arrived. This page is inside a preview frame, which usually blocks motion sensors. Open the app from its own web address to run this check.');
      } else {
        ui.finish('issue', 'No motion readings arrived. If auto-rotate also doesn\'t work, the sensor may be faulty. Restart the device and try again first.');
      }
      return;
    }
    $('#m-status').textContent = 'Sensors are reporting. Tilt the device in every direction.';

    const answer = await ui.choose('Does the bubble follow your movements smoothly?', [
      { label: 'Yes, smoothly', value: 'pass', kind: 'dark' },
      { label: 'No, it\'s stuck or jumpy', value: 'issue' },
    ]);
    const range = Math.round(Math.max(maxB - minB, maxG - minG));
    ui.finish(answer, answer === 'pass'
      ? `Motion sensors respond smoothly (moved through ${range}° of tilt).`
      : 'The motion sensors report but don\'t follow movement well. Restart the device; if it stays jumpy or stuck, the sensor may be damaged (often after a drop).');
  },
};
