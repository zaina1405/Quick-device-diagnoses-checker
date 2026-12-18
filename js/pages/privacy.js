/**
 * pages/privacy.js: the privacy page (privacy.html).
 *
 * The page is plain text. The only script work is adding a link to the
 * source code (in every [data-repo] span) when REPO_URL is set in js/config.js.
 */
import { initSite } from '../site.js';
import { REPO_URL } from '../config.js';
import { esc } from '../ui.js';

initSite();

if (REPO_URL) {
  document.querySelectorAll('[data-repo]').forEach((el) => {
    el.innerHTML = ` on <a href="${esc(REPO_URL)}" rel="noopener">GitHub</a>`;
  });
}
