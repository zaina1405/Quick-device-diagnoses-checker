/**
 * pages/photo.js: optional Photo diagnosis (photo.html).
 *
 * All of the feature lives in js/ai.js: an opt-in form that sends photos
 * to Google's Gemini API with the visitor's own key. It stays hidden
 * until the consent box is ticked.
 */
import { initSite } from '../site.js';
import { detectDevice } from '../device.js';
import { initAi } from '../ai.js';

initSite();
initAi(document.getElementById('ai'), detectDevice());
