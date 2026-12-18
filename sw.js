/**
 * sw.js: the service worker. It lets the site open without a connection.
 *
 * - Pages (HTML) are network-first: you always get the latest version
 *   when online, and the saved copy when offline.
 * - Everything else (CSS, JS, icons) is cache-first, because those files
 *   only change when the site is updated.
 * - Bump VERSION on every release. The new worker then fetches fresh
 *   copies and deletes the old cache when it takes over.
 *
 * It only handles GET requests to this site. Requests to other sites
 * (like Photo diagnosis talking to Google) are never touched, and nothing
 * from the camera, microphone or sensors ever passes through here.
 */
const VERSION = 'v3.0.0';
const CACHE = `device-check-${VERSION}`;

// Written by the build helper; keep this list in sync with the files.
const PRECACHE = [
  /* precache:start */
  './',
  './404.html',
  './checks.html',
  './css/styles.css',
  './css/motion.css',
  './faq.html',
  './guides.html',
  './icon.svg',
  './index.html',
  './js/ai.js',
  './js/boot.js',
  './js/config.js',
  './js/data/faq.js',
  './js/data/guides/laptop.js',
  './js/data/guides/phone.js',
  './js/data/guides/tablet.js',
  './js/data/tools.js',
  './js/data/troubleshooter.js',
  './js/device.js',
  './js/faq.js',
  './js/guides.js',
  './js/pages/basic.js',
  './js/pages/checks.js',
  './js/pages/faq.js',
  './js/pages/guides.js',
  './js/pages/home.js',
  './js/pages/photo.js',
  './js/pages/privacy.js',
  './js/pages/troubleshoot.js',
  './js/pages/used.js',
  './js/runner.js',
  './js/site.js',
  './js/store.js',
  './js/tests/battery.js',
  './js/tests/camera.js',
  './js/tests/index.js',
  './js/tests/keyboard.js',
  './js/tests/loopback.js',
  './js/tests/microphone.js',
  './js/tests/motion.js',
  './js/tests/network.js',
  './js/tests/screen.js',
  './js/tests/speakers.js',
  './js/tests/touch.js',
  './js/tests/vibration.js',
  './js/troubleshooter.js',
  './js/ui.js',
  './manifest.webmanifest',
  './photo.html',
  './privacy.html',
  './support.html',
  './troubleshoot.html',
  './used.html',
  './plus.html',
  './shop.html',
  './credits.html',
  './css/plus.css',
  './css/shop.css',
  './css/tech.css',
  './css/ai.css',
  './js/plan.js',
  './js/data/parts.js',
  './js/pages/plus.js',
  './js/pages/shop.js',
  './js/pages/credits.js',
  './js/pages/support.js',
  /* precache:end */
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('device-check-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // The network check times requests to this site; never answer those from the cache.
  if (url.searchParams.has('ping')) return;

  if (req.mode === 'navigate') {
    // Pages: network first, saved copy when offline, the home page as a last resort.
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || caches.match('./index.html')),
    );
    return;
  }

  // Assets: cache first, then the network (and keep a copy).
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })),
  );
});
