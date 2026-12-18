/**
 * pages/plus.js: the Device check Plus page (plus.html).
 *
 * The copy is written into plus.html so it reads without JavaScript.
 * This module keeps the prices and perks in step with PLUS in plan.js
 * (the one source of truth), and wires up the demo switch:
 *   - "Start the free demo" turns the demo membership on (joinDemo)
 *   - "End demo" turns it off (leaveDemo)
 * initPlanUI() (called by initSite) already shows and hides the
 * [data-plus-show] blocks and the nav pill. Here we only add the
 * "since" date, a polite status message, and move focus to the block
 * that replaces the button you pressed, so keyboard users don't lose
 * their place. Nothing is sent anywhere: it is one localStorage key.
 */
import { initSite } from '../site.js';
import { PLUS, isMember, memberSince, joinDemo, leaveDemo, onPlanChange } from '../plan.js';

initSite();

const $$ = (sel) => [...document.querySelectorAll(sel)];
const setText = (sel, text) => $$(sel).forEach((n) => { n.textContent = text; });

/* Prices and perks from PLUS, so this page never disagrees with the gates. */
setText('[data-plus-price]', `${PLUS.price} a ${PLUS.period}, or ${PLUS.studentPrice} for students`);
setText('[data-plus-month]', `${PLUS.price} a ${PLUS.period}`);
setText('[data-plus-month-plain]', PLUS.price);
setText('[data-plus-student]', PLUS.studentPrice);
setText('[data-plus-sessions]', `${PLUS.sessionsPerMonth} a month`);
setText('[data-plus-discount]', `${Math.round(PLUS.discount * 100)}% off`);
PLUS.perks.forEach((perk) => {
  const tile = document.querySelector(`[data-perk="${perk.id}"]`);
  if (!tile) return;
  tile.querySelector('[data-perk-title]').textContent = perk.title;
  tile.querySelector('[data-perk-body]').textContent = perk.body;
});

/* "You're on the Plus demo since 18 December 2026" */
const live = document.querySelector('[data-plan-live]');
function sinceText() {
  const d = memberSince();
  if (!d || Number.isNaN(d.getTime())) return "You're on the Plus demo";
  const when = d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  return `You're on the Plus demo since ${when}`;
}
function syncStatus() {
  setText('[data-plan-status]', isMember() ? sinceText() : "You're on the Plus demo");
}
syncStatus();

let focusNext = null;
onPlanChange((member) => {
  syncStatus();
  // initPlanUI's listener ran first (it was added in initSite), so the
  // new blocks are already showing and can take focus.
  if (focusNext) {
    const target = document.querySelector(focusNext);
    focusNext = null;
    if (target && !target.closest('[hidden]')) target.focus({ preventScroll: false });
  }
  if (live) live.textContent = member ? 'Plus demo turned on.' : 'Plus demo turned off.';
});

$$('[data-plan-join]').forEach((btn) => btn.addEventListener('click', () => {
  focusNext = btn.dataset.focus || null;
  joinDemo();
}));
$$('[data-plan-leave]').forEach((btn) => btn.addEventListener('click', () => {
  focusNext = btn.dataset.focus || null;
  leaveDemo();
}));
