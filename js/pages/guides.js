/**
 * pages/guides.js: the repair guide library (guides.html).
 *
 * Addresses it understands:
 *   guides.html?q=charge&d=phone   start with a search and a device filter
 *                                  (the home page's search form sends these)
 *   guides.html#<guide id>         open one guide for reading
 *
 * While a guide is open, the page <h1> and <title> become the guide's
 * title, and a thin progress line under the nav shows how far down the
 * page you are.
 */
import { initSite, initSeg } from '../site.js';
import { initGuides, findGuide, guideArticle } from '../guides.js';

initSite();

const $ = (id) => document.getElementById(id);
const library = $('guides');
const article = $('g-article');
const title = $('page-title');
const lead = $('page-lead');
const progress = $('read-progress');
const pageTitle = document.title;
const listTitle = title.textContent;
let lastId = null;

const params = new URLSearchParams(location.search);
initGuides(library, { device: params.get('d') || 'all', q: params.get('q') || '' });
initSeg(library.querySelector('.seg'));

/** Show the library or a single guide, depending on the address. */
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  const guide = id && findGuide(id);

  if (guide) {
    lastId = guide.id;
    article.innerHTML = guideArticle(guide);
    article.hidden = false;
    library.hidden = true;
    lead.hidden = true;
    title.textContent = guide.title;
    document.title = `${guide.title} | Device check`;
    progress.hidden = false;
    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
    updateProgress();
    return;
  }

  article.hidden = true;
  article.innerHTML = '';
  library.hidden = false;
  lead.hidden = false;
  title.textContent = listTitle;
  document.title = pageTitle;
  progress.hidden = true;
  library.querySelector('.seg')?.syncThumb?.();
  // Coming back from a guide: return to where it was in the list.
  if (lastId) {
    const link = library.querySelector(`li[data-id="${window.CSS?.escape ? CSS.escape(lastId) : lastId}"] a`);
    link?.scrollIntoView({ block: 'center' });
    link?.focus({ preventScroll: true });
  }
}

/* ---------------- Reading progress ---------------- */
let ticking = false;
function updateProgress() {
  ticking = false;
  if (progress.hidden) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  progress.style.transform = `scaleX(${p})`;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
window.addEventListener('resize', updateProgress, { passive: true });

window.addEventListener('hashchange', route);
route();
