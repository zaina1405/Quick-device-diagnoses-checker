/**
 * faq.js: renders the FAQ and filters it as you type.
 */
import { faq } from './data/faq.js';
import { esc, list } from './ui.js';

const block = (b) => (typeof b === 'string' ? `<p>${esc(b)}</p>` : list(b.list));

export function initFaq(container, input) {
  container.classList.add('faq');
  container.innerHTML = faq.map((item, i) => `
    <details id="faq-${i}">
      <summary>${esc(item.q)}</summary>
      <div class="a">${item.a.map(block).join('')}</div>
    </details>`).join('') + '<p class="mute" id="faq-none" hidden>No questions match that. Try a shorter word.</p>';

  // Plain-text version of each item for searching.
  const text = faq.map((item) => [item.q, ...item.a.map((b) => (typeof b === 'string' ? b : b.list.join(' ')))].join(' ').toLowerCase());
  const items = [...container.querySelectorAll('details')];
  const none = container.querySelector('#faq-none');

  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((el, i) => {
      const match = words.every((w) => text[i].includes(w));
      el.hidden = !match;
      if (match) shown++;
      // Open matches while searching so the answer is visible straight away.
      el.open = words.length > 0 && match;
    });
    none.hidden = shown > 0;
  };
  input.addEventListener('input', filter);
  if (input.value) filter();
}
