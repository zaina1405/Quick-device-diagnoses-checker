/**
 * pages/home.js: the home page (index.html).
 *
 * The first screen is the tool itself: pick a device, then search the
 * guides, jump to a common symptom in the troubleshooter, or open the
 * checks. The device you pick is remembered for this tab so the other
 * pages start on it, and the symptom links carry it along.
 *
 * Motion on this page (styles in css/motion.css), in page order:
 *   1  Hero drawing: picking a device morphs the drawing (crossfade,
 *      scale and blur) and redraws its ticks; the drawing leans a few
 *      degrees toward a mouse pointer and settles back as you scroll on.
 *   2  How it works: the phone drawing is pinned while three steps
 *      scroll past. Scroll position inside each step drives its screen:
 *      checks tick off, questions appear, repair steps fill.
 *   3  Facts: the big number counts up once, its ring draws in, and the
 *      ring drifts a little with scroll.
 * Everything here is skipped or shown in its final state under
 * prefers-reduced-motion, and the page reads fine with no JavaScript.
 */
import { initSite, savedDevice, saveDevice, onScrollFrame, prefersReducedMotion, finePointer, nextFrame } from '../site.js';
import { detectDevice } from '../device.js';

initSite();

const env = detectDevice();
const reduce = prefersReducedMotion();
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const seg = document.getElementById('home-device');

/* ---------------- 1. Hero: device picker and drawing ---------------- */
const hero = document.querySelector('.hero');
const heroArt = document.querySelector('.hero-art');
const tilt = document.querySelector('.hero-tilt');
const arts = [...document.querySelectorAll('.hero-art .art')];
let drawTimer = 0;

/* Make the ticks, crosses and ring drawable: pathLength="1" turns each
   stroke into a 0..1 line that stroke-dashoffset can draw in. */
function prepareDrawings() {
  if (reduce || !heroArt) return;
  arts.forEach((svg) => {
    svg.querySelectorAll('.tick, .cross').forEach((p, i) => {
      p.setAttribute('pathLength', '1');
      p.style.setProperty('--i', String(i));
    });
    const ring = svg.querySelector('.ring');
    const [a, b] = (ring?.getAttribute('stroke-dasharray') || '').split(/[\s,]+/).map(Number);
    if (ring && a && b) {
      const f = a / b; // how full the ring is drawn
      ring.setAttribute('pathLength', '1');
      ring.style.strokeDasharray = `${f.toFixed(3)} 2`;
      ring.style.setProperty('--f', (f + 0.01).toFixed(3));
    }
  });
  heroArt.classList.add('is-live');
}

/** Show a device's drawing and point the symptom links at it. */
function useDevice(d, drawDelay = 0) {
  const current = arts.find((svg) => svg.dataset.device === d);
  arts.forEach((svg) => svg.classList.toggle('on', svg === current));
  if (heroArt?.classList.contains('is-live')) {
    clearTimeout(drawTimer);
    // The outgoing drawing keeps its ticks while it fades, then resets.
    drawTimer = setTimeout(() => arts.forEach((svg) => { if (svg !== current) svg.classList.remove('drawn'); }), 500);
    const draw = () => current?.classList.add('drawn');
    if (drawDelay) setTimeout(draw, drawDelay);
    else nextFrame(() => nextFrame(draw));
  }
  // Symptom links open the troubleshooter on this device.
  document.querySelectorAll('[data-symptom]').forEach((a) => {
    a.href = `troubleshoot.html#symptom=${a.dataset.symptom}&device=${d}`;
  });
}

prepareDrawings();
if (seg) {
  const start = savedDevice() || env.type;
  const radio = seg.querySelector(`input[value="${start}"]`);
  if (radio) radio.checked = true;
  seg.syncThumb?.();
  // On first load the ticks draw in just after the hero's entrance.
  useDevice(seg.querySelector('input:checked')?.value || 'phone', 520);
  seg.addEventListener('change', (e) => {
    saveDevice(e.target.value);
    useDevice(e.target.value);
  });
}

/* Scroll: as the hero leaves, the drawing sinks up to 48px, shrinks to
   92% and fades a little. Only transform and opacity change. */
if (hero && heroArt && !reduce) {
  let last = -1;
  onScrollFrame(() => {
    if (heroArt.offsetParent === null) return; // hidden on narrow screens
    const p = clamp((window.scrollY || 0) / (hero.offsetHeight || 1));
    if (p === last) return;
    last = p;
    heroArt.style.transform = p ? `translate3d(0, ${(p * 48).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})` : '';
    heroArt.style.opacity = p ? (1 - p * 0.6).toFixed(3) : '';
  });
}

/* Pointer: the drawing leans toward a mouse (at most 3 degrees and 6px),
   eased with a simple spring so it never snaps. Mouse and trackpad only. */
if (hero && heroArt && tilt && !reduce && finePointer()) {
  let tx = 0, ty = 0, cx = 0, cy = 0, running = false, box = null;
  const step = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    const settled = Math.abs(tx - cx) + Math.abs(ty - cy) < 0.002;
    if (settled) { cx = tx; cy = ty; }
    tilt.style.transform = (cx || cy)
      ? `perspective(900px) rotateX(${(-cy * 3).toFixed(2)}deg) rotateY(${(cx * 3).toFixed(2)}deg) translate3d(${(cx * 6).toFixed(2)}px, ${(cy * 6).toFixed(2)}px, 0)`
      : '';
    if (settled) running = false;
    else nextFrame(step);
  };
  const kick = () => { if (!running) { running = true; nextFrame(step); } };
  // Measure the drawing once per hover, not on every move.
  hero.addEventListener('pointerenter', () => { box = null; }, { passive: true });
  window.addEventListener('scroll', () => { box = null; }, { passive: true });
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    box ||= heroArt.getBoundingClientRect();
    if (!box.width) return;
    tx = clamp((e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2), -1, 1);
    ty = clamp((e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2), -1, 1);
    kick();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); }, { passive: true });
}

/* ---------------- 2. How it works: the pinned scroll story ----------------
   Each step's position against a line a little below the middle of the
   window gives the active step and how far through it you are (0 to 1).
   Steps above the line count as finished, steps below as not started,
   so scrolling back up replays them. Rows switch on at thresholds and
   CSS animates them, so the motion stays smooth whatever the scroll speed. */
const how = document.querySelector('.how');
if (how) {
  const steps = [...how.querySelectorAll('.how-step')];
  const fig = how.querySelector('.how-fig');
  const screens = [...how.querySelectorAll('.how-fig .state')].map((g) => ({
    g,
    rows: [...g.querySelectorAll('.row, .srow')],
    ring: g.querySelector('.ring'),
    prog: g.querySelector('.prog'),
  }));
  let active = -1;
  const last = [];

  const paint = (a, t) => {
    if (a !== active) {
      active = a;
      steps.forEach((s, j) => s.classList.toggle('on', j === a));
      screens.forEach((s, j) => s.g.classList.toggle('on', j === a));
    }
    screens.forEach((s, j) => {
      const tt = j < a ? 1 : j > a ? -1 : t; // -1: not started, nothing shown
      if (last[j] === tt) return;
      last[j] = tt;
      let passed = 0;
      s.rows.forEach((row, k) => {
        const on = tt >= 0 && tt >= (k / s.rows.length) * 0.85;
        row.classList.toggle('is-on', on);
        if (on && row.querySelector('.tick')) passed++;
      });
      if (s.ring) { // 4 passing checks of 5 fill the ring to 80%
        s.ring.style.strokeDashoffset = String(80 - passed * 20);
        s.ring.style.opacity = passed ? '1' : '0';
      }
      if (s.prog) { // the progress bar follows the scroll directly
        const v = clamp(tt / 0.85);
        s.prog.style.strokeDashoffset = (1.02 * (1 - v)).toFixed(3);
        s.prog.style.opacity = v > 0.01 ? '1' : '0';
      }
    });
  };

  how.classList.add('is-live');
  paint(0, reduce ? 1 : 0);
  onScrollFrame(() => {
    if (!fig || fig.offsetParent === null) return; // stacked layout on narrow screens: nothing to drive
    const line = (window.innerHeight || 1) * 0.58;
    let a = 0, t = 0;
    steps.forEach((step, i) => {
      const r = step.getBoundingClientRect();
      if (r.top <= line) { a = i; t = clamp((line - r.top) / Math.max(1, r.height * 0.7)); }
    });
    paint(a, reduce ? 1 : t);
  });
}

/* ---------------- 3. Facts: count-up and drifting ring ---------------- */
const count = document.querySelector('.fact-big .count');
const factRing = document.querySelector('.fact-ring');

function countUp(el, to, ms = 1200) {
  const t0 = performance.now();
  const tick = (now) => {
    const t = clamp((now - t0) / ms);
    el.textContent = String(Math.round(to * (1 - (1 - t) ** 3))); // ease-out cubic
    if (t < 1) nextFrame(tick);
  };
  nextFrame(tick);
}

if (count && !reduce && 'IntersectionObserver' in window) {
  const to = Number(count.dataset.to) || 0;
  count.textContent = '0';
  factRing?.classList.add('is-armed');
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    countUp(count, to);
    factRing?.classList.add('is-in');
  }, { threshold: 0.6 });
  io.observe(count.closest('.fact-hero') || count);
}

if (factRing && !reduce) {
  const section = factRing.closest('.section');
  onScrollFrame(() => {
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    if (r.bottom < 0 || r.top > vh) return;
    // -1 when the section is just below the window, +1 when just above it
    const p = clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1);
    factRing.style.transform = `translate3d(0, ${(p * -40).toFixed(1)}px, 0)`;
  });
}
