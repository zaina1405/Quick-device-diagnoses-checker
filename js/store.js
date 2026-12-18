/**
 * store.js: remembers check results in this browser only (localStorage).
 * Storage can be missing or full (private mode, strict settings), so every
 * call is wrapped in try/catch and the app keeps working without it.
 */
const KEY = 'device-check:results:v1';

export function loadResults() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function saveResults(results) {
  try { localStorage.setItem(KEY, JSON.stringify(results)); } catch { /* storage unavailable */ }
}
