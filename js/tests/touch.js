/**
 * Touch grid — map dead zones on a touchscreen.
 *
 * How it works: cover the screen with a grid of squares. Every square the
 * finger passes over turns green. Squares that never light up after the
 * person has swiped over them point to a dead area in the touch layer.
 * Also records how many fingers the screen detected at once (multi-touch).
 */

const CELL = 56; // target square size in CSS pixels (about a fingertip)

export default {
  id: 'touch',
  name: 'Touch grid',
  symptom: 'screen',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 3 1.7V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L5 15a1.8 1.8 0 0 1 3-2l1 1.2"/></svg>',
  blurb: 'Swipe over every square to find parts of the screen that ignore touch.',
  intro: [
    'A grid of squares will cover the screen. Slide your finger over every square until they all turn green.',
    'Squares that won\'t turn green even when you press them directly are likely dead spots.',
  ],
  detects: [
    'Areas of the touchscreen that don\'t respond (dead zones)',
    'How many fingers the screen can track at once',
  ],
  misses: [
    'Ghost touches that happen on their own when you aren\'t touching it',
    'Pressure or Apple Pencil and stylus problems',
    'Touch faults that come and go with temperature',
  ],
  support(env) {
    if (env.touchPoints > 0) return { ok: true };
    return {
      ok: false,
      reason: 'This device doesn\'t report a touchscreen, so there\'s nothing to test. That\'s normal for most laptops and desktops.',
      instead: 'If your laptop does have a touchscreen, make sure it\'s turned on in your device settings, then reload this page.',
    };
  },

  async run(ui) {
    const layer = ui.layer();
    const el = layer.el;
    try { await el.requestFullscreen?.(); } catch { /* fine */ }

    const cols = Math.max(4, Math.round(innerWidth / CELL));
    const rows = Math.max(6, Math.round(innerHeight / CELL));
    const total = cols * rows;
    const hit = new Set();
    const active = new Set(); // pointer ids currently touching
    let maxFingers = 0;

    el.innerHTML = `
      <div class="grid-cells" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">
        ${'<i></i>'.repeat(total)}
      </div>
      <div class="pill"><span id="touch-count">0 of ${total}</span></div>`;
    const cells = [...el.querySelectorAll('.grid-cells i')];
    cells.forEach((c, i) => { c.dataset.i = i; });
    const pill = el.querySelector('.pill');
    const count = el.querySelector('#touch-count');

    const finishBtn = document.createElement('button');
    finishBtn.className = 'btn btn-small';
    finishBtn.type = 'button';
    finishBtn.textContent = 'Finish';
    pill.append(finishBtn);

    // Light up whatever square is under a point. elementFromPoint works for
    // touch drags too (a touch's target stays the square where it started).
    const mark = (x, y) => {
      const c = document.elementFromPoint(x, y);
      if (c && c.dataset.i !== undefined && !hit.has(c.dataset.i)) {
        hit.add(c.dataset.i);
        c.classList.add('on');
        count.textContent = `${hit.size} of ${total}`;
        if (hit.size === total) done();
      }
    };

    const onDown = (e) => {
      if (pill.contains(e.target)) return; // let the Finish button work
      active.add(e.pointerId);
      maxFingers = Math.max(maxFingers, active.size);
      // Hide the pill while touching so the squares under it can be reached.
      pill.style.visibility = 'hidden';
      mark(e.clientX, e.clientY);
    };
    const onMove = (e) => {
      if (!active.has(e.pointerId)) return;
      // getCoalescedEvents gives the in-between points of a fast swipe.
      const pts = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      (pts.length ? pts : [e]).forEach((p) => mark(p.clientX, p.clientY));
    };
    const onUp = (e) => {
      active.delete(e.pointerId);
      if (!active.size) pill.style.visibility = '';
    };

    let resolveDone;
    const finished = new Promise((r) => { resolveDone = r; });
    function done() { resolveDone(); }

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    finishBtn.addEventListener('click', done);

    await finished;
    if (document.fullscreenElement) await document.exitFullscreen?.().catch(() => {});
    layer.remove();
    if (ui.closed) return;

    const missed = total - hit.size;
    const fingers = maxFingers > 1 ? ` The screen tracked up to ${maxFingers} fingers at once.` : '';
    if (missed === 0) {
      ui.finish('pass', `Every square responded.${fingers}`);
      return;
    }

    // Show a small map of the squares that never lit up.
    ui.body.innerHTML = `
      <p><strong>${missed} of ${total}</strong> squares never registered a touch (red below).</p>
      <div class="minimap" style="grid-template-columns:repeat(${cols},1fr)">
        ${cells.map((c, i) => `<i class="${hit.has(String(i)) ? '' : 'miss'}"></i>`).join('')}
      </div>`;
    const answer = await ui.choose('Did you try those squares and they ignored you?', [
      { label: 'Yes, they didn\'t respond', value: 'issue', kind: 'dark' },
      { label: 'No, I skipped them', value: 'skip' },
    ]);
    if (answer === 'issue') {
      ui.finish('issue', `${missed} squares didn't respond to touch.${fingers} A dead area in one place often means a damaged digitiser (the touch layer of the screen).`);
    } else {
      ui.finish('pass', `The squares you tried all responded (${missed} skipped).${fingers}`);
    }
  },
};
