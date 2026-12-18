/**
 * pages/basic.js: entry for pages with no tool of their own
 * (support.html and 404.html). It only runs the shared site behaviour:
 * menu, theme switch and the service worker.
 */
import { initSite } from '../site.js';

initSite();
