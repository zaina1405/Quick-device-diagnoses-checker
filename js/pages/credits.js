/**
 * pages/credits.js: Photo credits (credits.html).
 *
 * Lists every photo used on the site from CREDITS in js/data/parts.js,
 * with the parts that use it. If a thumbnail can't load, a neutral
 * picture icon takes its place.
 */
import { initSite } from '../site.js';
import { esc } from '../ui.js';
import { CREDITS, PARTS } from '../data/parts.js';

initSite();

const box = document.getElementById('credits');
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="10" r="1.6" fill="currentColor"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5L19 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const safeUrl = (u) => (/^https:\/\//.test(String(u || '')) ? String(u) : '');

if (!CREDITS.length) {
  document.getElementById('credits-fix').hidden = true;
  box.innerHTML = `<div class="credits-none">
    <p><strong>This version of Device check uses no photos.</strong></p>
    <p>The pictures in the parts shop are drawings made for this site. When openly licensed photos are added, each one will be listed here with its author, licence and source.</p>
  </div>`;
} else {
  box.innerHTML = `<p>Photos are loaded from Wikimedia Commons when the page opens. Each one is shared under the open licence shown, by the author named.</p>
  <ul class="credit-list">${CREDITS.map((c) => {
    const used = PARTS.filter((p) => p.image?.credit === c.id).map((p) => p.name);
    const src = safeUrl(c.src);
    const lic = safeUrl(c.licenceUrl);
    const source = safeUrl(c.source);
    return `<li class="credit">
      <div class="credit-pic">${src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async" width="240" height="180">` : ICON}</div>
      <div>
        <h2>${esc(c.title)}</h2>
        <dl>
          <dt>Author</dt><dd>${esc(c.author)}</dd>
          <dt>Licence</dt><dd>${lic ? `<a href="${esc(lic)}" rel="license noopener" target="_blank">${esc(c.licence)}</a>` : esc(c.licence)}</dd>
          <dt>Source</dt><dd>${source ? `<a href="${esc(source)}" rel="noopener" target="_blank">Wikimedia Commons file page</a>` : 'Not recorded'}</dd>
        </dl>
        ${used.length ? `<p class="credit-used">Used for: ${used.map(esc).join(', ')}</p>` : ''}
      </div>
    </li>`;
  }).join('')}</ul>`;
  box.querySelectorAll('.credit-pic img').forEach((img) => {
    const swap = () => { img.parentElement.innerHTML = ICON; };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener('error', swap, { once: true });
  });
}
