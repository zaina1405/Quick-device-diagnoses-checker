/**
 * pages/shop.js: the Parts shop (shop.html). DEMO ONLY.
 *
 * - The catalogue comes from js/data/parts.js.
 * - Members of the Plus demo (js/plan.js) see member prices, worked out
 *   from PLUS.discount. Prices update the moment the membership changes,
 *   in this tab or another one.
 * - The cart lives in localStorage under 'device-check:cart' as
 *   { items: { <part id>: <quantity> } }. It never leaves the browser.
 * - There is no checkout: no payment, card, address or email fields
 *   anywhere. The Checkout button is disabled and says why.
 */
import { initSite } from '../site.js';
import { esc } from '../ui.js';
import { PLUS, isMember, joinDemo, onPlanChange } from '../plan.js';
import { PARTS, findPart, memberPrice } from '../data/parts.js';

initSite();

const CART_KEY = 'device-check:cart';
const LOW_STOCK = 5;
const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const fmt = (n) => money.format(n);
const pct = `${Math.round(PLUS.discount * 100)}%`;

/* ---------------- Part drawings ----------------
   Shown when an item has no photo, or its photo fails to load. Original
   line art, themed with the site's tokens through css/shop.css. */
const ART = {
  battery: '<rect class="b" x="26" y="10" width="44" height="52" rx="5"/><rect class="s" x="40" y="4" width="16" height="8" rx="2"/><path class="a" d="M42 36h12M48 30v12"/><path class="k" d="M34 52h28"/>',
  lbattery: '<rect class="b" x="10" y="22" width="76" height="28" rx="4"/><path class="k" d="M29 22v28M48 22v28M67 22v28"/><rect class="s" x="40" y="15" width="16" height="7" rx="2"/><path class="a" d="M16 36h6M19 33v6"/>',
  screen: '<rect class="b" x="30" y="4" width="36" height="64" rx="7"/><rect class="s" x="34" y="10" width="28" height="52" rx="3"/><path class="a" d="M38 30l14-14M40 42l20-20"/><path class="k" d="M44 7h8"/>',
  back: '<rect class="b" x="30" y="4" width="36" height="64" rx="7"/><rect class="s" x="35" y="9" width="15" height="15" rx="4"/><circle class="k" cx="40" cy="14" r="2.5"/><circle class="k" cx="45" cy="19" r="2.5"/><path class="a" d="M52 40l-6 8 8 2-5 10"/>',
  lens: '<circle class="b" cx="30" cy="36" r="14"/><circle class="s" cx="30" cy="36" r="8"/><circle class="b" cx="60" cy="26" r="10"/><circle class="s" cx="60" cy="26" r="5"/><circle class="b" cx="66" cy="52" r="8"/><path class="a" d="M24 30l4-4"/>',
  protector: '<rect class="b" x="34" y="8" width="34" height="60" rx="7"/><rect class="s" x="26" y="4" width="34" height="60" rx="7"/><path class="a" d="M32 24l12-12M32 36l22-22"/>',
  port: '<rect class="b" x="14" y="18" width="68" height="36" rx="4"/><rect class="s" x="22" y="26" width="26" height="12" rx="6"/><path class="k" d="M28 32h14"/><circle class="k" cx="62" cy="30" r="3"/><circle class="k" cx="72" cy="30" r="3"/><path class="a" d="M58 44h16"/>',
  tablet: '<rect class="b" x="14" y="6" width="68" height="60" rx="7"/><rect class="s" x="20" y="12" width="56" height="48" rx="3"/><circle class="a" cx="56" cy="32" r="5"/><circle class="a" cx="56" cy="32" r="10" opacity=".45"/>',
  flex: '<rect class="b" x="8" y="26" width="18" height="20" rx="3"/><rect class="s" x="12" y="31" width="10" height="5" rx="2.5"/><path class="k" d="M26 31c14 0 14 18 28 18s12-18 26-18M26 41c14 0 14 18 28 18s12-18 26-18"/><rect class="b" x="78" y="26" width="10" height="20" rx="2"/>',
  stylus: '<path class="b" d="M18 58l6-14 44-34 6 8-44 34z"/><path class="k" d="M24 44l6 8"/><path class="a" d="M18 58l-4 8 8-4"/><path class="k" d="M62 14l6 8"/>',
  ssd: '<rect class="b" x="6" y="24" width="84" height="24" rx="3"/><rect class="s" x="16" y="29" width="18" height="14" rx="1.5"/><rect class="s" x="40" y="29" width="18" height="14" rx="1.5"/><rect class="s" x="64" y="30" width="10" height="12" rx="1.5"/><circle class="k" cx="86" cy="36" r="2"/><path class="k" d="M10 48v-4M14 48v-4M18 48v-4"/>',
  ram: '<rect class="b" x="8" y="18" width="80" height="34" rx="3"/><rect class="s" x="14" y="24" width="12" height="16" rx="1.5"/><rect class="s" x="30" y="24" width="12" height="16" rx="1.5"/><rect class="s" x="54" y="24" width="12" height="16" rx="1.5"/><rect class="s" x="70" y="24" width="12" height="16" rx="1.5"/><path class="a" d="M12 52v-6M18 52v-6M24 52v-6M30 52v-6M36 52v-6M42 52v-6M54 52v-6M60 52v-6M66 52v-6M72 52v-6M78 52v-6M84 52v-6"/>',
  keyboard: '<rect class="b" x="6" y="16" width="84" height="40" rx="5"/><path class="k" d="M14 26h6M26 26h6M38 26h6M50 26h6M62 26h6M74 26h8M14 36h6M26 36h6M38 36h6M50 36h6M62 36h6M74 36h8"/><path class="a" d="M28 46h40"/>',
  fan: '<rect class="b" x="14" y="6" width="60" height="60" rx="8"/><circle class="s" cx="44" cy="36" r="22"/><circle class="b" cx="44" cy="36" r="6"/><path class="k" d="M44 30c2-8 10-10 14-6M50 36c8 2 10 10 6 14M44 42c-2 8-10 10-14 6M38 36c-8-2-10-10-6-14"/><path class="a" d="M74 24h14v24h-14"/>',
  cable: '<path class="k" d="M14 50c0-20 20-28 34-20s30 4 34-14"/><rect class="b" x="4" y="50" width="20" height="12" rx="4"/><rect class="b" x="72" y="6" width="20" height="12" rx="4" transform="rotate(-20 82 12)"/><path class="a" d="M10 56h8"/>',
  driver: '<rect class="b" x="40" y="4" width="16" height="30" rx="6"/><path class="k" d="M44 12v14M52 12v14"/><rect class="s" x="45" y="34" width="6" height="20"/><path class="a" d="M48 54v12"/><rect class="s" x="12" y="44" width="20" height="20" rx="3"/><path class="k" d="M17 50h2M25 50h2M17 58h2M25 58h2"/><rect class="s" x="64" y="44" width="20" height="20" rx="3"/><path class="k" d="M69 50h2M77 50h2M69 58h2M77 58h2"/>',
  picks: '<path class="b" d="M10 54l20-34 20 34z"/><path class="s" d="M44 58l16-40 14 6-16 40z"/><path class="b" d="M70 62l12-50 8 2-12 50z"/><circle class="a" cx="30" cy="44" r="3"/>',
  spudger: '<path class="b" d="M14 60l52-48 6 6-52 48z"/><path class="a" d="M66 12l12-6-6 12"/><path class="b" d="M28 64l48-44 5 5-48 44z"/><path class="a" d="M76 20l10-4-4 10"/>',
  suction: '<path class="b" d="M18 50c0-10 12-16 30-16s30 6 30 16z"/><path class="k" d="M14 50h68"/><rect class="s" x="38" y="14" width="20" height="20" rx="4"/><path class="a" d="M30 14h36"/>',
  strap: '<rect class="b" x="12" y="20" width="32" height="32" rx="16"/><rect class="s" x="20" y="28" width="16" height="16" rx="8"/><path class="k" d="M44 36c6 0 6-8 12-8s6 16 12 16 6-16 12-16"/><rect class="b" x="78" y="30" width="12" height="12" rx="2"/><path class="a" d="M84 42v14"/>',
  paste: '<rect class="b" x="18" y="28" width="50" height="16" rx="3"/><path class="k" d="M30 28v16M42 28v16"/><path class="s" d="M68 31l14 3v4l-14 3z"/><path class="k" d="M6 36h12M10 28v16"/><circle class="a" cx="88" cy="36" r="3"/>',
  adhesive: '<rect class="b" x="12" y="10" width="72" height="52" rx="5"/><path class="a" d="M22 20h52v32H22z"/><path class="k" d="M30 28h36v16H30z"/>',
};
const ART_LABEL = { Phone: 'P', Tablet: 'T', Laptop: 'L', Tools: 'T' };

function art(part) {
  const body = ART[part.icon];
  if (!body) return `<span class="part-ph-letter">${esc(ART_LABEL[part.category] || '?')}</span>`;
  return `<svg class="part-art" viewBox="0 0 96 72" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** The picture for a part: its photo if it has one, its drawing otherwise. */
function picture(part) {
  if (part.image?.src) {
    return `<div class="part-pic"><img src="${esc(part.image.src)}" alt="${esc(part.image.alt || '')}" loading="lazy" decoding="async" width="640" height="480" data-fallback="${esc(part.id)}"></div>`;
  }
  return `<div class="part-pic is-art">${art(part)}</div>`;
}

/** Swap any photo that fails to load for the part's drawing. */
function guardImages(root) {
  root.querySelectorAll('img[data-fallback]').forEach((img) => {
    const swap = () => {
      const part = findPart(img.dataset.fallback);
      const box = img.parentElement;
      if (!part || !box) return;
      box.classList.add('is-art');
      box.innerHTML = art(part);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener('error', swap, { once: true });
  });
}

/* ---------------- Cart storage ---------------- */
function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || 'null');
    const items = raw && typeof raw.items === 'object' ? raw.items : {};
    const clean = {};
    for (const [id, qty] of Object.entries(items)) {
      const part = findPart(id);
      const n = Math.floor(Number(qty));
      if (part && part.stock > 0 && n > 0) clean[id] = Math.min(n, part.stock);
    }
    return clean;
  } catch { return {}; }
}
let cart = readCart();
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify({ items: cart })); } catch { /* storage blocked: cart lasts until the page closes */ }
  renderCartCount();
  if (dialog.open) renderCart();
}
const cartUnits = () => Object.values(cart).reduce((a, b) => a + b, 0);

function setQty(id, qty) {
  const part = findPart(id);
  if (!part) return;
  const n = Math.max(0, Math.min(part.stock, Math.floor(qty)));
  if (n > 0) cart[id] = n; else delete cart[id];
  saveCart();
}

/* ---------------- Prices ---------------- */
function priceBlock(part, member) {
  const mp = memberPrice(part.price);
  if (member) {
    return `<p class="price is-member">
      <span class="sr">Member price ${fmt(mp)}, regular price ${fmt(part.price)}</span>
      <span class="price-now" aria-hidden="true">${fmt(mp)}</span>
      <s class="price-was" aria-hidden="true">${fmt(part.price)}</s>
      <span class="price-tag" aria-hidden="true"><span class="plus-mark">+</span> Plus</span>
    </p>`;
  }
  return `<p class="price">
      <span class="price-now">${fmt(part.price)}</span>
      <a class="price-hint" href="plus.html">Plus price ${fmt(mp)}</a>
    </p>`;
}

function stockChip(part) {
  if (part.stock <= 0) return '<span class="chip s-out">Out of stock</span>';
  if (part.stock <= LOW_STOCK) return `<span class="chip s-blocked">Only ${part.stock} left</span>`;
  return '<span class="chip s-pass">In stock</span>';
}

/* ---------------- Product grid ---------------- */
const state = { cat: 'all', q: '', sort: 'featured' };
const grid = $('parts');

function visibleParts() {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = PARTS.filter((p) => {
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (!words.length) return true;
    const hay = `${p.name} ${p.compat} ${p.description} ${p.category}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
  if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
  return list;
}

function card(part, member) {
  const out = part.stock <= 0;
  const inCart = cart[part.id] || 0;
  const full = !out && inCart >= part.stock;
  const kind = part.difficulty ? `${part.difficulty} repair` : part.category === 'Tools' ? '' : 'Accessory';
  const meta = [part.category, kind].filter(Boolean).map(esc).join(' <span aria-hidden="true">·</span> ');
  return `<li class="part" data-id="${esc(part.id)}">
    ${picture(part)}
    <div class="part-body">
      <p class="part-meta">${meta}</p>
      <h3 class="part-name" id="pn-${esc(part.id)}">${esc(part.name)}</h3>
      <p class="part-compat">${esc(part.compat)}</p>
      <p class="part-desc">${esc(part.description)}</p>
      <div class="part-row">${priceBlock(part, member)}${stockChip(part)}</div>
      <div class="part-actions">
        <button class="btn ${out || full ? 'btn-line' : 'btn-dark'} btn-small" type="button" data-add="${esc(part.id)}"
          aria-describedby="pn-${esc(part.id)}"${out || full ? ' disabled' : ''}>${out ? 'Out of stock' : full ? 'All in cart' : 'Add to cart'}</button>
        ${inCart ? `<span class="part-incart">${inCart} in cart</span>` : ''}
        ${part.guide ? `<a class="more-link part-guide" href="${esc(part.guide)}">Repair guide<span class="sr"> for ${esc(part.name)}</span></a>` : ''}
      </div>
    </div>
  </li>`;
}

function renderGrid() {
  const member = isMember();
  const list = visibleParts();
  grid.innerHTML = list.map((p) => card(p, member)).join('');
  guardImages(grid);
  $('shop-empty').hidden = list.length > 0;
  $('shop-count').textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}${member ? `, member prices shown (${pct} off)` : ''}`;
}

/** Redraw one card in place, keeping focus on its button if it had it. */
function refreshCard(id) {
  const li = grid.querySelector(`li[data-id="${CSS.escape(id)}"]`);
  const part = findPart(id);
  if (!li || !part) return;
  const hadFocus = li.contains(document.activeElement);
  const fresh = document.createElement('template');
  fresh.innerHTML = card(part, isMember()).trim();
  const el = fresh.content.firstElementChild;
  li.replaceWith(el);
  guardImages(el);
  if (hadFocus) {
    const btn = el.querySelector('[data-add]');
    (btn && !btn.disabled ? btn : $('cart-open')).focus({ preventScroll: true });
  }
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const part = findPart(btn.dataset.add);
  if (!part || part.stock <= 0) return;
  setQty(part.id, (cart[part.id] || 0) + 1);
  announce(`Added ${part.name}. ${cartUnits()} ${cartUnits() === 1 ? 'item' : 'items'} in your cart.`);
  refreshCard(part.id);
  const again = grid.querySelector(`[data-add="${CSS.escape(part.id)}"]`);
  if (again && !again.disabled) {
    again.textContent = 'Added';
    again.classList.add('is-added');
    setTimeout(() => { if (again.isConnected) { again.textContent = 'Add to cart'; again.classList.remove('is-added'); } }, 1400);
  }
});

function announce(text) {
  const live = $('shop-live');
  live.textContent = '';
  requestAnimationFrame(() => { live.textContent = text; });
}

/* Filters */
$('shop-cat').addEventListener('change', (e) => { state.cat = e.target.value; renderGrid(); });
$('shop-sort').addEventListener('change', (e) => { state.sort = e.target.value; renderGrid(); });
let qTimer;
$('shop-q').addEventListener('input', (e) => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => { state.q = e.target.value.trim(); renderGrid(); }, 120);
});

/* ---------------- Plan slot: upsell for guests, note for members ---------------- */
function renderPlan() {
  const slot = $('plan-slot');
  if (isMember()) {
    slot.innerHTML = `<p class="demo-note"><span class="plus-mark" aria-hidden="true">+</span>
      <span>You're on the Plus demo, so member prices are shown, ${esc(pct)} off every part and tool.</span>
      <a href="plus.html">Manage Plus</a></p>`;
    return;
  }
  slot.innerHTML = `<div class="plus-strip">
      <p class="plus-strip-text"><span class="plus-mark" aria-hidden="true">+</span>
        <span><strong>${esc(PLUS.name)} members pay ${esc(pct)} less</strong> on every part and tool, and get technician sessions and AI photo diagnosis.</span></p>
      <div class="plus-strip-actions">
        <button class="btn btn-accent btn-small" type="button" data-join>Start the free demo</button>
        <a class="more-link" href="plus.html">What Plus includes</a>
      </div>
      <p class="plus-strip-fine">Demo only: no payment is taken. Switch it off any time on the Plus page.</p>
    </div>`;
  slot.querySelector('[data-join]').addEventListener('click', () => {
    joinDemo();
    announce(`Plus demo on. Member prices are now shown, ${pct} off.`);
    $('plan-slot').querySelector('a')?.focus({ preventScroll: true });
  });
}

/* ---------------- Cart count (header button and floating button) ---------------- */
const fab = $('cart-fab');
let headInView = true;
function renderCartCount() {
  const n = cartUnits();
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(n);
    el.classList.toggle('is-zero', n === 0);
  });
  document.querySelectorAll('[data-cart-sr]').forEach((el) => {
    el.textContent = n ? `, ${n} ${n === 1 ? 'item' : 'items'}` : ', empty';
  });
  fab.hidden = n === 0 || headInView;
}
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    headInView = entry.isIntersecting;
    renderCartCount();
  }).observe($('cart-open'));
}

/* ---------------- Cart drawer ---------------- */
const dialog = $('cart');
let opener = null;

function lineHtml(part, qty, member) {
  const unit = member ? memberPrice(part.price) : part.price;
  return `<li class="cart-line" data-id="${esc(part.id)}">
    <div class="cart-pic">${art(part)}</div>
    <div class="cart-info">
      <p class="cart-name">${esc(part.name)}</p>
      <p class="cart-unit">${fmt(unit)} each${member ? ` <s>${fmt(part.price)}</s>` : ''}</p>
      <div class="cart-ctrl">
        <div class="stepper" role="group" aria-label="Quantity of ${esc(part.name)}">
          <button type="button" data-step="-1" aria-label="${qty === 1 ? 'Remove' : 'One fewer'} ${esc(part.name)}">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
          <output aria-live="polite" aria-label="Quantity">${qty}</output>
          <button type="button" data-step="1" aria-label="One more ${esc(part.name)}"${qty >= part.stock ? ' disabled' : ''}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12h12M12 6v12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </div>
        <button class="cart-remove" type="button" data-remove>Remove<span class="sr"> ${esc(part.name)}</span></button>
      </div>
      ${qty >= part.stock ? `<p class="cart-max">That's all ${part.stock} we have.</p>` : ''}
    </div>
    <p class="cart-line-total">${fmt(unit * qty)}</p>
  </li>`;
}

function totals(member) {
  let regular = 0;
  let members = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const part = findPart(id);
    if (!part) continue;
    regular += part.price * qty;
    members += memberPrice(part.price) * qty;
  }
  regular = Math.round(regular * 100) / 100;
  members = Math.round(members * 100) / 100;
  return { regular, members, saving: Math.round((regular - members) * 100) / 100, total: member ? members : regular };
}

function renderCart() {
  const member = isMember();
  const body = $('cart-body');
  const foot = $('cart-foot');
  const entries = Object.entries(cart).map(([id, qty]) => [findPart(id), qty]).filter(([p]) => p);
  if (!entries.length) {
    body.innerHTML = `<div class="cart-empty">
      <p><strong>Your cart is empty.</strong></p>
      <p>Add a part from the list and it will show up here. Your cart stays in this browser only.</p>
    </div>`;
    foot.innerHTML = '';
    return;
  }
  const t = totals(member);
  body.innerHTML = `<ul class="cart-lines">${entries.map(([p, q]) => lineHtml(p, q, member)).join('')}</ul>`;
  foot.innerHTML = `
    <dl class="cart-sum">
      <div><dt>Subtotal, ${cartUnits()} ${cartUnits() === 1 ? 'item' : 'items'}</dt><dd>${fmt(t.regular)}</dd></div>
      ${member
        ? `<div class="is-save"><dt><span class="plus-mark" aria-hidden="true">+</span> Plus member savings (${esc(pct)})</dt><dd>&minus;${fmt(t.saving)}</dd></div>`
        : `<div class="is-hint"><dt>With Plus you would save</dt><dd>${fmt(t.saving)}</dd></div>`}
      <div class="is-total"><dt>Total</dt><dd>${fmt(t.total)}</dd></div>
    </dl>
    <button class="btn btn-dark cart-checkout" type="button" disabled aria-describedby="checkout-note">Checkout</button>
    <p class="cart-note" id="checkout-note">Checkout is turned off in this demo. No payment is taken and nothing is shipped.</p>
    <div class="cart-foot-row">
      <button class="btn btn-line btn-small" type="button" data-clear>Clear cart</button>
      ${member ? '' : '<a class="more-link" href="plus.html">See Plus prices</a>'}
    </div>`;
}

function openCart(from) {
  opener = from || document.activeElement;
  renderCart();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  document.body.classList.add('locked');
  dialog.querySelector('[data-cart-close]').focus();
}
function closeCart() {
  if (!dialog.open) return;
  if (typeof dialog.close === 'function') dialog.close();
  else { dialog.removeAttribute('open'); onClosed(); }
}
function onClosed() {
  document.body.classList.remove('locked');
  const back = opener && opener.isConnected && !opener.hidden ? opener : $('cart-open');
  back.focus({ preventScroll: true });
}
dialog.addEventListener('close', onClosed);
// Escape is handled by the dialog itself (it fires "cancel", then "close").
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) { closeCart(); return; } // a click on the backdrop
  if (e.target.closest('[data-cart-close]')) { closeCart(); return; }
  const line = e.target.closest('.cart-line');
  const step = e.target.closest('[data-step]');
  if (line && step) {
    const id = line.dataset.id;
    const next = (cart[id] || 0) + Number(step.dataset.step);
    setQty(id, next);
    refreshCard(id);
    keepFocus(id, step.dataset.step);
    return;
  }
  if (line && e.target.closest('[data-remove]')) {
    const part = findPart(line.dataset.id);
    setQty(line.dataset.id, 0);
    refreshCard(line.dataset.id);
    announce(`Removed ${part?.name || 'item'}.`);
    focusFirst();
    return;
  }
  if (e.target.closest('[data-clear]')) {
    const ids = Object.keys(cart);
    cart = {};
    saveCart();
    ids.forEach(refreshCard);
    announce('Cart cleared.');
    focusFirst();
  }
});

/** After a quantity change the cart is redrawn: put focus back on the same button. */
function keepFocus(id, dir) {
  const line = dialog.querySelector(`.cart-line[data-id="${CSS.escape(id)}"]`);
  if (!line) { focusFirst(); return; }
  const btn = line.querySelector(`[data-step="${dir}"]`);
  (btn && !btn.disabled ? btn : line.querySelector('[data-step="-1"]')).focus();
}
function focusFirst() {
  (dialog.querySelector('.cart-line [data-step]') || dialog.querySelector('[data-cart-close]')).focus();
}

$('cart-open').addEventListener('click', (e) => openCart(e.currentTarget));
fab.addEventListener('click', (e) => openCart(e.currentTarget));

/* ---------------- Keep in step with the membership and other tabs ---------------- */
function renderAll() {
  renderPlan();
  renderGrid();
  renderCartCount();
  if (dialog.open) renderCart();
}
onPlanChange(renderAll);
window.addEventListener('storage', (e) => {
  if (e.key !== CART_KEY) return;
  cart = readCart();
  renderGrid();
  renderCartCount();
  if (dialog.open) renderCart();
});

// guides.html links may send ?q= to this page too (e.g. shop.html?q=battery).
const startQ = new URLSearchParams(location.search).get('q');
if (startQ) { $('shop-q').value = startQ; state.q = startQ.trim(); }

renderAll();
