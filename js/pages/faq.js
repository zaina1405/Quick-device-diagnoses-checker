/**
 * pages/faq.js: questions and answers (faq.html).
 *
 * The questions are already written into faq.html, so they read without
 * JavaScript. js/faq.js redraws them from js/data/faq.js and adds the
 * search box. A link like faq.html#faq-3 opens that question.
 */
import { initSite } from '../site.js';
import { initFaq } from '../faq.js';

initSite();
initFaq(document.getElementById('faq'), document.getElementById('faq-q'));

function openFromHash() {
  const el = location.hash && document.getElementById(location.hash.slice(1));
  if (el?.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'start' }); }
}
window.addEventListener('hashchange', openFromHash);
openFromHash();
