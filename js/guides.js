/**
 * guides.js: the repair guide library.
 *
 * Guide data lives in js/data/guides/ (one file per device family). This
 * module builds two views, and the page module (js/pages/guides.js)
 * switches between them using the address:
 *   guides.html               the library: device filter, search, list
 *   guides.html#<guide id>    one guide, laid out for reading
 */
import phone from './data/guides/phone.js';
import laptop from './data/guides/laptop.js';
import tablet from './data/guides/tablet.js';
import { esc } from './ui.js';

export const guides = [...phone, ...tablet, ...laptop];

export const FILTERS = [
  ['all', 'All'], ['phone', 'Phones'], ['tablet', 'Tablets'], ['laptop', 'Laptops'], ['accessory', 'Accessories'],
];
const LEVEL = { easy: 'Easy', medium: 'Medium', shop: 'Shop job' };
const DEVICE = { phone: 'Phone', tablet: 'Tablet', laptop: 'Laptop', accessory: 'Accessory' };

export const findGuide = (id) => guides.find((g) => g.id === id);

/** The short line of facts shown under a guide's title. */
function meta(g) {
  return `
    <span class="lvl lvl-${esc(g.difficulty)}">${LEVEL[g.difficulty] || esc(g.difficulty)}</span>
    <span>${esc(g.time)}</span>
    <span>${esc(g.category)}</span>
    <span>${g.device.map((d) => DEVICE[d] || esc(d)).join(', ')}</span>`;
}

/* ---------------- Library ---------------- */

/**
 * Build the library inside `root`.
 * @param {object} opts { device: one of FILTERS, q: starting search text }
 * @returns {{ apply: Function }} call apply() after changing the inputs from code
 */
export function initGuides(root, { device = 'all', q = '' } = {}) {
  if (!FILTERS.some(([v]) => v === device)) device = 'all';
  root.innerHTML = `
    <div class="g-tools">
      <fieldset class="seg" id="g-filter">
        <legend class="sr">Show guides for</legend>
        ${FILTERS.map(([v, l]) => `<label><input type="radio" name="gdev" value="${v}" ${v === device ? 'checked' : ''}><span>${l}</span></label>`).join('')}
      </fieldset>
      <label class="search"><span class="sr">Search the guides</span>
        <input type="search" id="g-q" placeholder="Search, e.g. won't charge" autocomplete="off" value="${esc(q)}">
      </label>
    </div>
    <p class="g-count" id="g-count" role="status" aria-live="polite"></p>
    <ol class="g-list" id="g-list">
      ${guides.map((g) => `
        <li data-id="${esc(g.id)}">
          <a class="g-row" href="#${esc(g.id)}">
            <span class="g-title">${esc(g.title)}</span>
            <span class="g-sum">${esc(g.summary)}</span>
            <span class="g-meta">${meta(g)}</span>
          </a>
        </li>`).join('')}
    </ol>
    <p class="empty" id="g-empty" hidden>No guides match that. Try a shorter word, another device, or <a href="troubleshoot.html">describe the problem in the troubleshooter</a>.</p>`;

  const rows = [...root.querySelectorAll('#g-list > li')];
  const text = guides.map((g) => [g.title, g.summary, g.category, ...g.steps].join(' ').toLowerCase());
  const input = root.querySelector('#g-q');
  const count = root.querySelector('#g-count');
  const empty = root.querySelector('#g-empty');

  const apply = () => {
    const dev = root.querySelector('input[name="gdev"]:checked')?.value || 'all';
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    rows.forEach((el, i) => {
      const ok = (dev === 'all' || guides[i].device.includes(dev)) && words.every((w) => text[i].includes(w));
      el.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown ? `${shown} guide${shown === 1 ? '' : 's'}` : '';
    empty.hidden = shown > 0;
  };

  root.querySelector('#g-filter').addEventListener('change', apply);
  input.addEventListener('input', apply);
  apply();
  return { apply };
}

/* ---------------- One guide ---------------- */

/** Full guide markup. The page puts the title in its <h1>. */
export function guideArticle(g) {
  return `
    <a class="g-back" href="#">All guides</a>
    <p class="g-meta">${meta(g)}</p>
    <p class="g-summary">${esc(g.summary)}</p>
    ${g.tools?.length ? `<div class="g-need"><h2>You need</h2><p>${esc(g.tools.join(', '))}</p></div>` : ''}
    <h2>Steps</h2>
    <ol class="steps">${g.steps.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    ${g.warnings?.length ? `<div class="g-warn"><h2>Be careful</h2><ul>${g.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}
    ${g.stopIf ? `<div class="g-stop"><h2>When to stop</h2><p>${esc(g.stopIf)}</p></div>` : ''}
    <div class="g-next">
      <a class="btn btn-dark" href="troubleshoot.html">Still stuck? Answer a few questions</a>
      <a class="btn" href="#">All guides</a>
    </div>`;
}
