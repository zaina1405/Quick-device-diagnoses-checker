/**
 * Cameras — live preview of each camera, plus the torch where supported.
 *
 * How it works: getUserMedia opens a camera; enumerateDevices then lists
 * every camera (names only appear after permission is granted). The person
 * switches between them and judges the picture. Nothing is recorded.
 *
 * Privacy: the stream only goes to the <video> preview on this page. It is
 * never recorded, saved or sent anywhere, and every track is stopped when
 * the check finishes or the sheet closes (see ui.onClose in runner.js).
 */
import { mediaError, esc } from '../ui.js';

export default {
  id: 'camera',
  name: 'Cameras',
  symptom: 'camera',
  needsPermission: 'camera',
  capturesMedia: 'camera',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  blurb: 'Opens each camera so you can check for blur, black spots or a dead lens.',
  intro: [
    'Your browser will ask to use the camera. Allow it, then switch between cameras and look at the picture.',
    'Nothing is recorded or uploaded.',
  ],
  detects: [
    'A camera that won\'t start or shows only black',
    'Blur that won\'t focus, spots, cracks or haze in the picture',
    'How many cameras the browser can see',
    'Whether the torch (flashlight) works, on Android Chrome',
  ],
  misses: [
    'Extra lenses (ultra-wide, zoom) that browsers often hide behind one camera',
    'Shaky or buzzing image stabilisation unless you notice it in the preview',
    'Photo quality at full resolution',
  ],
  support() {
    return navigator.mediaDevices?.getUserMedia
      ? { ok: true }
      : { ok: false, reason: 'This browser doesn\'t allow websites to use the camera. Camera access also needs a secure (https) address.', instead: 'Open your camera app, try each camera, and zoom into a photo to check for spots or blur.' };
  },

  async run(ui) {
    ui.body.innerHTML = `<p>Waiting for camera permission…</p>${ui.privacyNote}`;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    } catch (err) {
      const r = mediaError(err, 'camera', ui.env);
      ui.finish(r.status, r.note);
      return;
    }
    // `stream` changes when switching cameras, so this always stops the current one.
    const stop = () => stream?.getTracks().forEach((t) => t.stop());
    ui.onClose(stop);            // runs now if the sheet was closed during the prompt
    if (ui.ended) return;

    // Labels are only filled in after permission, which we now have.
    const cams = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
    if (ui.ended) return;
    let current = stream.getVideoTracks()[0]?.getSettings().deviceId;

    ui.body.innerHTML = `
      <video class="cam" id="cam-video" playsinline muted autoplay></video>
      <p class="mute" id="cam-label"></p>
      <div class="row" id="cam-list"></div>
      ${ui.privacyNote}`;
    const video = ui.body.querySelector('#cam-video');
    const label = ui.body.querySelector('#cam-label');
    const listEl = ui.body.querySelector('#cam-list');
    video.srcObject = stream;

    const show = () => {
      const track = stream.getVideoTracks()[0];
      const s = track?.getSettings() || {};
      label.textContent = `${track?.label || 'Camera'}${s.width ? ` · ${s.width}×${s.height}` : ''}`;
      // Buttons to switch camera, and a torch toggle when the camera supports it.
      listEl.innerHTML = cams.map((c, i) => `
        <button class="btn btn-small ${c.deviceId === current ? 'btn-dark' : ''}" type="button" data-id="${esc(c.deviceId)}">
          ${esc(niceName(c.label, i))}
        </button>`).join('');
      const caps = track?.getCapabilities?.() || {};
      if (caps.torch) {
        const t = document.createElement('button');
        t.className = 'btn btn-small';
        t.type = 'button';
        t.textContent = 'Toggle torch';
        let on = false;
        t.onclick = () => { on = !on; track.applyConstraints({ advanced: [{ torch: on }] }).catch(() => {}); };
        listEl.append(t);
      }
    };
    show();
    ui.onClose(() => { video.srcObject = null; });

    listEl.addEventListener('click', async (e) => {
      const id = e.target.closest('[data-id]')?.dataset.id;
      if (!id || id === current) return;
      stop();
      try {
        const next = await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: id } } });
        // The check may have finished or closed while this camera was starting.
        if (ui.ended) { next.getTracks().forEach((t) => t.stop()); return; }
        stream = next;
        current = id;
        video.srcObject = stream;
      } catch (err) {
        if (ui.ended) return;
        label.textContent = `That camera wouldn't start (${err.name}). It may be in use or faulty.`;
      }
      show();
    });

    const answer = await ui.choose(
      `Found ${cams.length} camera${cams.length === 1 ? '' : 's'}. Is each picture clear, without black spots, haze or blur that won't focus?`,
      [
        { label: 'All look good', value: 'pass', kind: 'dark' },
        { label: 'One has a problem', value: 'issue' },
      ],
    );
    ui.finish(answer, answer === 'pass'
      ? `${cams.length} camera${cams.length === 1 ? '' : 's'} working with a clear picture.`
      : 'You saw a problem with a camera. Clean the lens with a soft cloth and remove any case or screen protector covering it, then check again. Persistent spots, cracks or blur usually need a camera or lens-cover replacement.');
  },
};

/** Browsers name cameras inconsistently; give them friendlier names. */
function niceName(label, i) {
  if (/front|user|facetime/i.test(label)) return 'Front camera';
  if (/back|rear|environment/i.test(label)) return /ultra|wide|tele/i.test(label) ? label : 'Back camera';
  return label || `Camera ${i + 1}`;
}
