/**
 * pages/troubleshoot.js: the symptom troubleshooter (troubleshoot.html).
 *
 * The tree itself is rendered by js/troubleshooter.js. This module joins
 * it to the rest of the site:
 *   - troubleshoot.html#symptom=<id>&device=<phone|tablet|laptop>
 *     jumps straight to a symptom (used by "Get repair help" on a failed
 *     check, and by the symptom links on the home page);
 *   - "Run the related check" opens checks.html#run=<check id>;
 *   - the current place in the tree is kept in sessionStorage, so coming
 *     back from the Checks page returns to the same question.
 */
import { initSite, savedDevice, saveDevice } from '../site.js';
import { detectDevice } from '../device.js';
import { initTroubleshooter, startSymptom, getState, setState } from '../troubleshooter.js';

initSite();

const STATE_KEY = 'device-check:ts';
const env = detectDevice();
const root = document.getElementById('ts');

// Start on the device picked on the home page, or the one we detected.
initTroubleshooter(root, { ...env, type: savedDevice() || env.type }, {
  runTest(id) { location.href = `checks.html#run=${encodeURIComponent(id)}`; },
});

function save() {
  const s = getState();
  saveDevice(s.device);
  try { sessionStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
}

/** Read #symptom=…&device=… and jump there. Returns true if it did. */
function fromHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const symptom = params.get('symptom');
  const device = params.get('device');
  if (!symptom && !device) return false;
  if (['phone', 'tablet', 'laptop'].includes(device)) setState({ device, symptom: null, path: [] });
  if (symptom) startSymptom(symptom);
  // Drop the hash so reloading keeps the visitor's own place instead.
  history.replaceState(null, '', location.pathname + location.search);
  save();
  return true;
}

if (!fromHash()) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STATE_KEY));
    if (saved) setState(saved);
  } catch { /* nothing saved */ }
}

// The troubleshooter handles its own clicks first (its listener was added
// first), so by the time this runs the state is up to date.
root.addEventListener('click', save);
window.addEventListener('hashchange', fromHash);
