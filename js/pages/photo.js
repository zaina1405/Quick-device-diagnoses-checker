/**
 * pages/photo.js: AI diagnosis (photo.html), a Device check Plus feature.
 *
 * The page shows one of two things, and switches live when the demo
 * membership changes (in this tab or another):
 *   - guests: the Plus card from plan.js renderGate()
 *   - members: the AI diagnosis panel from ai.js initMemberAi()
 * Below either one sits a collapsed "use your own Gemini key" section,
 * the bring-your-own-key flow that worked before Plus and still works
 * for everyone. All of the AI logic lives in js/ai.js.
 */
import { initSite } from '../site.js';
import { detectDevice } from '../device.js';
import { isMember, onPlanChange, renderGate } from '../plan.js';
import { initByok, initMemberAi } from '../ai.js';

initSite();

const env = detectDevice();
const root = document.getElementById('ai');
root.innerHTML = `
  <div id="ai-gate"></div>
  <div id="ai-member" hidden></div>
  <div id="ai-byok-wrap" class="ai-byok-wrap"></div>`;

const gate = document.getElementById('ai-gate');
const memberEl = document.getElementById('ai-member');
const byok = initByok(document.getElementById('ai-byok-wrap'), env);
let panel = null;

function sync(member) {
  gate.hidden = member;
  if (member) gate.innerHTML = '';
  else {
    renderGate(gate, {
      feature: 'ai',
      title: 'Get a plain-English read on what\'s wrong',
      body: 'Send a photo of the damage or a screenshot of your settings, and AI diagnosis tells you what it sees, what\'s most likely wrong and what to try next. No API key needed.',
      onJoin: () => panel?.focus(),
    });
  }
  memberEl.hidden = !member;
  if (member && !panel) panel = initMemberAi(memberEl, env, { onUseKey: () => byok.open() });
  byok.setMember(member);
}

sync(isMember());
onPlanChange(sync);
