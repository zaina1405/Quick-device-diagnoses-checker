/**
 * boot.js: the only classic (non-module) script. It runs in <head>,
 * before the page is drawn, and does two small things:
 *   1. adds the "js" class to <html>, so CSS can fold the mobile menu
 *      only when the script that opens it will run;
 *   2. applies a saved Light or Dark choice, so the page never flashes
 *      the wrong theme.
 * Everything else lives in the ES modules under js/.
 */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var theme = localStorage.getItem('device-check:theme');
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
  } catch (e) { /* storage blocked: follow the system setting */ }
})();
