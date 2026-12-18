/**
 * site.js: behaviour shared by every page.
 *
 * Each page has its own entry module in js/pages/ which calls initSite()
 * first, then sets up its own tool. initSite() handles:
 *   - the mobile menu button in the global nav
 *   - the Auto / Light / Dark theme switch in the footer
 *   - sliding-pill segmented controls (any .seg with radio inputs)
 *   - the optional one-time blur-and-rise of .reveal elements
 *   - the global nav gaining its frosted bar and hairline once you scroll
 *   - registering the service worker (sw.js) for offline use
 *
 * It also exports small motion helpers the page modules share:
 * onScrollFrame (one rAF-throttled scroll and resize loop for the whole
 * page), prefersReducedMotion, finePointer, nextFrame and revealChildren.
 *
 * The header and footer markup is written out in full in every HTML
 * file, so the site still reads and navigates with JavaScript off.
 * Nothing here is required for content to show.
 */
import { isFramed } from './device.js';
import { initPlanUI } from './plan.js';

const THEME_KEY = 'device-check:theme';
const DEVICE_KEY = 'device-check:device';
const DEVICES = ['phone', 'tablet', 'laptop'];

export function initSite() {
  initNav();
  initTheme();
  document.querySelectorAll('.seg').forEach(initSeg);
  initNavScroll();
  initReveal();
  initPlanUI();
  registerServiceWorker();
}

/* ---------------- Device picked on the home page ----------------
   Remembered for this tab only (sessionStorage), so the troubleshooter,
   guides and Buying used pages can start on the same device. */
export function savedDevice() {
  try {
    const d = sessionStorage.getItem(DEVICE_KEY);
    return DEVICES.includes(d) ? d : null;
  } catch { return null; }
}
export function saveDevice(d) {
  if (!DEVICES.includes(d)) return;
  try { sessionStorage.setItem(DEVICE_KEY, d); } catch { /* storage blocked */ }
}

/* ---------------- Global nav: mobile menu ---------------- */
function initNav() {
  const nav = document.querySelector('.gnav');
  const btn = nav?.querySelector('.menu-btn');
  if (!btn) return;
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('.gnav-links a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  // Close the menu if the window grows past the mobile layout.
  window.matchMedia?.('(min-width: 901px)').addEventListener?.('change', (m) => { if (m.matches) setOpen(false); });
}

/* ---------------- Theme switch in the footer ---------------- */
function initTheme() {
  const radios = document.querySelectorAll('input[name="theme"]');
  if (!radios.length) return;
  let current = 'auto';
  try { current = localStorage.getItem(THEME_KEY) || 'auto'; } catch { /* storage blocked */ }
  radios.forEach((r) => { r.checked = r.value === current; });
  radios.forEach((r) => r.addEventListener('change', () => {
    const value = r.value;
    if (value === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', value);
    try {
      if (value === 'auto') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, value);
    } catch { /* storage blocked: the choice lasts until the page closes */ }
  }));
}

/* ---------------- Segmented control with a sliding pill ----------------
   The control is a set of radio inputs, so it already works without this.
   This adds a "thumb" element and slides it to the checked option. */
export function initSeg(seg) {
  if (!seg || seg.dataset.segReady) return;
  if (!seg.querySelector('input[type="radio"]')) return; // button-style segs are left as they are
  seg.dataset.segReady = '1';
  const thumb = document.createElement('span');
  thumb.className = 'seg-thumb';
  thumb.setAttribute('aria-hidden', 'true');
  seg.prepend(thumb);

  const place = () => {
    const input = seg.querySelector('input:checked');
    const target = input?.nextElementSibling;
    if (!target) { seg.classList.remove('is-live'); return; }
    const s = seg.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    if (!r.width) return; // hidden or not laid out yet; the observer will call again
    thumb.style.width = `${r.width}px`;
    thumb.style.height = `${r.height}px`;
    thumb.style.transform = `translate(${r.left - s.left}px, ${r.top - s.top}px)`;
    seg.classList.add('is-live');
  };

  // First placement without animation, then let it slide.
  seg.classList.add('is-snap');
  place();
  requestAnimationFrame(() => requestAnimationFrame(() => seg.classList.remove('is-snap')));

  seg.addEventListener('change', place);
  seg.syncThumb = place;
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      seg.classList.add('is-snap');
      place();
      requestAnimationFrame(() => seg.classList.remove('is-snap'));
    }).observe(seg);
  }
}

/** Check a radio in a seg from code and move the thumb. */
export function setSeg(seg, value) {
  const input = seg?.querySelector(`input[value="${window.CSS?.escape ? CSS.escape(value) : value}"]`);
  if (!input) return;
  input.checked = true;
  seg.syncThumb?.();
}

/* ---------------- Faint spotlight that follows the pointer ----------------
   Used on the check tiles. Only on devices with a real hover pointer. */
export function spotlight(container, selector) {
  if (!window.matchMedia?.('(hover: hover)').matches) return;
  container.addEventListener('pointermove', (e) => {
    const tile = e.target.closest(selector);
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--x', `${e.clientX - r.left}px`);
    tile.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
}

/* ---------------- Motion helpers ----------------
   Every scroll-linked effect on the site goes through onScrollFrame, so
   the page has one passive scroll listener and does its reads and writes
   once per animation frame. The helpers check for each API first,
   because the test suite runs in jsdom, which has no matchMedia or
   IntersectionObserver. */
export function prefersReducedMotion() {
  return !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
}
/** A mouse or trackpad that can hover: the only place pointer effects run. */
export function finePointer() {
  return !!window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;
}
export function nextFrame(fn) {
  return window.requestAnimationFrame ? window.requestAnimationFrame(fn) : setTimeout(fn, 16);
}

const frameJobs = new Set();
let frameQueued = false;
function runFrameJobs() {
  frameQueued = false;
  frameJobs.forEach((fn) => fn());
}
function queueFrame() {
  if (frameQueued) return;
  frameQueued = true;
  nextFrame(runFrameJobs);
}
/** Run fn once now (next frame) and then at most once per frame while the page scrolls or resizes. */
export function onScrollFrame(fn) {
  if (!frameJobs.size) {
    window.addEventListener('scroll', queueFrame, { passive: true });
    window.addEventListener('resize', queueFrame, { passive: true });
  }
  frameJobs.add(fn);
  queueFrame();
  return () => frameJobs.delete(fn);
}

/* ---------------- Global nav: frosted bar after scrolling ----------------
   At the very top the nav sits on the page with no bar or line. Once you
   scroll, motion.css fades in the frosted bar and a hairline, and the
   brand mark tightens a little. */
function initNavScroll() {
  const nav = document.querySelector('.gnav');
  if (!nav) return;
  let scrolled = null;
  onScrollFrame(() => {
    const s = (window.scrollY || 0) > 8;
    if (s === scrolled) return;
    scrolled = s;
    nav.classList.toggle('is-scrolled', s);
  });
}

/* ---------------- One-time blur-and-rise on scroll ----------------
   Elements with .reveal rise 16px out of a 6px blur once as they come
   into view (motion.css). Children of a [data-stagger] list are treated
   the same way, one after another. The hidden start state is only
   switched on here, after checking that the browser can observe
   scrolling and the visitor hasn't asked for reduced motion, so nothing
   stays hidden if this never runs. */
let revealIO = null;
function canReveal() {
  return 'IntersectionObserver' in window && !prefersReducedMotion();
}
/* The stagger is counted within each batch that arrives together, so a
   list item that scrolls in on its own never waits behind its siblings. */
function getRevealIO() {
  if (revealIO) return revealIO;
  revealIO = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, k) => {
      const el = e.target;
      const step = Number(el.dataset.revealStep) || 0;
      if (step) el.style.setProperty('--d', `${Math.min(k, 8) * step}ms`);
      el.classList.add('in');
      revealIO.unobserve(el);
      // Drop the delay once it has played, so later hovers aren't delayed.
      el.addEventListener('transitionend', () => el.style.removeProperty('--d'), { once: true });
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  return revealIO;
}
/** Start watching elements: anything already on screen is shown straight away, never faded. */
function observeReveal(els, step) {
  const vh = window.innerHeight || 0;
  els.forEach((el) => {
    el.classList.add('reveal');
    if (el.getBoundingClientRect().top < vh) { el.classList.add('in'); return; }
    el.dataset.revealStep = String(step);
    getRevealIO().observe(el);
  });
}
function initReveal() {
  if (!canReveal()) return;
  const lists = [...document.querySelectorAll('[data-stagger]')];
  const listItems = new Set(lists.flatMap((l) => [...l.children]));
  const els = [...document.querySelectorAll('.reveal')].filter((el) => !listItems.has(el));
  if (!els.length && !lists.length) return;
  document.documentElement.classList.add('can-reveal');
  observeReveal(els, 70);                                   // neighbouring blocks
  lists.forEach((l) => observeReveal([...l.children], 45)); // list items cascade faster
}
/**
 * For content drawn by a page script: reveal each match inside a container
 * as it scrolls into view, staggered within each batch.
 */
export function revealChildren(container, selector) {
  if (!container || !canReveal()) return;
  document.documentElement.classList.add('can-reveal');
  observeReveal([...container.querySelectorAll(selector)], 50);
}

/**
 * One quick cascade for a freshly drawn set of tiles (checks page, filter
 * changes): each child rises in 40ms after the one before. CSS only plays
 * it while the container has .is-entering, so a re-render mid-way is fine.
 */
export function staggerIn(container) {
  if (!container || prefersReducedMotion()) return;
  [...container.children].forEach((el, i) => el.style.setProperty('--i', String(Math.min(i, 12))));
  container.classList.remove('is-entering');
  void container.offsetWidth; // restart the CSS animation
  container.classList.add('is-entering');
  clearTimeout(container._enterTimer);
  container._enterTimer = setTimeout(() => container.classList.remove('is-entering'), 1100);
}

/* ---------------- Service worker ----------------
   Skipped inside frames (previews) and on plain http, except localhost,
   because browsers only allow service workers on secure origins and a
   worker registered inside someone else's frame would be confusing. */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (isFramed()) return;
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (location.protocol !== 'https:' && !local) return;
  const go = () => navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => { /* offline support is optional */ });
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
}
