/**
 * plan.js: the Device check Plus membership, demo only.
 *
 * Plus unlocks three things: technician sessions, AI photo diagnosis and
 * member prices in the parts shop. This build is a demo for judges and
 * testers, so "joining" just flips a flag in localStorage on this device.
 * No payment is taken, no card is asked for and nothing is sent anywhere.
 *
 * Exports:
 *   PLUS            name, price and the list of perks (one source of truth)
 *   isMember()      true when the demo membership is on
 *   joinDemo()      turn the demo membership on
 *   leaveDemo()     turn it off
 *   onPlanChange(fn) call fn(isMember) when it changes, in this tab or another
 *   renderGate(el, opts)  draw the "this is a Plus feature" card into el
 *   initPlanUI()    keep the nav's Plus link and any [data-plus-*] bits in sync
 */
import { esc } from './ui.js';

const KEY = 'device-check:plan';
const EVENT = 'device-check:plan-change';

export const PLUS = {
  name: 'Device check Plus',
  price: '$4.99',
  period: 'month',
  studentPrice: '$2.99',
  discount: 0.15,              // member price in the parts shop: 15% off
  sessionsPerMonth: 2,         // technician video sessions included
  perks: [
    { id: 'tech', title: 'Technician sessions', body: 'Two video sessions a month with a repair technician who walks you through the fix.' },
    { id: 'ai', title: 'AI photo diagnosis', body: 'Send a photo or a screenshot and get a plain-English read on what is wrong. No API key needed.' },
    { id: 'parts', title: '15% off parts', body: 'Member prices on every part and tool in the shop.' },
  ],
};

/** Read the stored plan. Returns null when not a member. */
function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : null;
    return data && data.tier === 'plus' ? data : null;
  } catch { return null; }
}

export function isMember() { return Boolean(read()); }

/** When the demo membership started (a Date), or null. */
export function memberSince() {
  const p = read();
  return p ? new Date(p.since) : null;
}

function announce() {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: isMember() }));
}

export function joinDemo() {
  try { localStorage.setItem(KEY, JSON.stringify({ tier: 'plus', demo: true, since: new Date().toISOString() })); } catch { /* storage blocked */ }
  announce();
}

export function leaveDemo() {
  try { localStorage.removeItem(KEY); } catch { /* storage blocked */ }
  announce();
}

/** Run fn(isMember) on every change, including changes made in another tab. */
export function onPlanChange(fn) {
  const run = () => fn(isMember());
  window.addEventListener(EVENT, run);
  window.addEventListener('storage', (e) => { if (e.key === KEY) run(); });
  return () => window.removeEventListener(EVENT, run);
}

/**
 * Draw the upgrade card for a Plus feature into el.
 * opts: { feature: 'tech' | 'ai' | 'parts', title, body, onJoin }
 * The card has one main button that turns on the demo membership right
 * here, so a judge can try the feature without leaving the page.
 */
export function renderGate(el, { feature, title, body, onJoin } = {}) {
  const perk = PLUS.perks.find((p) => p.id === feature);
  el.innerHTML = `
    <div class="gate" role="region" aria-label="${esc(title || 'Plus feature')}">
      <p class="gate-kicker"><span class="plus-mark" aria-hidden="true">+</span> Plus feature</p>
      <h2 class="gate-title">${esc(title || perk?.title || PLUS.name)}</h2>
      <p class="gate-body">${esc(body || perk?.body || '')}</p>
      <ul class="gate-perks">
        ${PLUS.perks.map((p) => `<li${p.id === feature ? ' class="on"' : ''}><strong>${esc(p.title)}.</strong> ${esc(p.body)}</li>`).join('')}
      </ul>
      <div class="gate-actions">
        <button class="btn btn-accent" type="button" data-join>Start the free demo</button>
        <a class="btn btn-line" href="plus.html">See what Plus includes</a>
      </div>
      <p class="gate-fine">Demo only: no payment is taken and nothing is sent anywhere. In a real launch Plus would be ${esc(PLUS.price)} a ${esc(PLUS.period)}, or ${esc(PLUS.studentPrice)} for students.</p>
    </div>`;
  el.querySelector('[data-join]').addEventListener('click', () => {
    joinDemo();
    onJoin?.();
  });
}

/**
 * Keep shared bits of every page in sync with the membership:
 *   - the "Plus" link in the global nav reads "Plus" or "Plus member"
 *   - elements with data-plus-show="member" / "guest" show for one or the other
 *   - a small demo banner shows while a member, with a way to switch off
 */
export function initPlanUI() {
  const sync = () => {
    const member = isMember();
    document.documentElement.classList.toggle('is-member', member);
    document.querySelectorAll('.nav-plus').forEach((a) => {
      a.textContent = member ? 'Plus member' : 'Get Plus';
      a.classList.toggle('on', member);
    });
    document.querySelectorAll('[data-plus-show]').forEach((n) => {
      n.hidden = n.dataset.plusShow === 'member' ? !member : member;
    });
  };
  sync();
  onPlanChange(sync);
}
