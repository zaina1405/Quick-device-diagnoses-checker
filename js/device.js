/**
 * device.js: best-guess facts about the device running the app.
 *
 * Browsers deliberately hide most hardware details (model name, serial,
 * battery health, temperatures) for privacy. Everything here is an
 * estimate built from what the browser does expose.
 */

/** True when this page runs inside another page's frame (e.g. a preview). */
export function isFramed() {
  try { return window.self !== window.top; } catch { return true; }
}

export function detectDevice() {
  const ua = navigator.userAgent;
  const touch = navigator.maxTouchPoints || 0;

  // iPadOS 13+ reports itself as a Mac. The giveaway is a touchscreen.
  const isIPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
  const isIPhone = /iPhone|iPod/.test(ua);
  const isAndroid = /Android/.test(ua);

  let os = 'Unknown';
  if (isIPhone) os = 'iOS';
  else if (isIPad) os = 'iPadOS';
  else if (isAndroid) os = 'Android';
  else if (/CrOS/.test(ua)) os = 'ChromeOS';
  else if (/Windows/.test(ua)) os = 'Windows';
  else if (/Macintosh/.test(ua)) os = 'macOS';
  else if (/Linux/.test(ua)) os = 'Linux';

  // Order matters: Edge, Opera and Samsung Internet also say "Chrome".
  let browser = 'Unknown';
  if (/SamsungBrowser/.test(ua)) browser = 'Samsung Internet';
  else if (/EdgA?\/|EdgiOS/.test(ua)) browser = 'Edge';
  else if (/OPR\//.test(ua)) browser = 'Opera';
  else if (/Firefox|FxiOS/.test(ua)) browser = 'Firefox';
  else if (/Chrome|CriOS/.test(ua)) browser = 'Chrome';
  else if (/Safari/.test(ua)) browser = 'Safari';

  // Laptops and desktops look the same to a browser, so both count as "laptop".
  const shortSide = Math.min(screen.width, screen.height);
  let type = 'laptop';
  if (isIPhone || (isAndroid && /Mobile/.test(ua))) type = 'phone';
  else if (isIPad || isAndroid) type = 'tablet';
  else if (touch > 0 && shortSide < 500) type = 'phone';

  return {
    os,
    browser,
    type,
    // Every browser on iPhone and iPad uses Apple's WebKit engine, so they share Safari's limits.
    apple: isIPhone || isIPad,
    touchPoints: touch,
    screen: {
      w: screen.width,
      h: screen.height,
      dpr: window.devicePixelRatio || 1,
      depth: screen.colorDepth,
    },
    cores: navigator.hardwareConcurrency || null,
    memory: navigator.deviceMemory || null, // Chromium only, and rounded (max 8)
    framed: isFramed(),
  };
}

/** Rows for the "This device" summary on the Checks tab. */
export function deviceRows(env) {
  const { w, h, dpr } = env.screen;
  const typeLabel = { phone: 'Phone', tablet: 'Tablet', laptop: 'Laptop or desktop' }[env.type];
  return [
    ['Looks like', typeLabel],
    ['System', env.os],
    ['Browser', env.browser],
    ['Screen', `${Math.round(w * dpr)} × ${Math.round(h * dpr)} px`],
    ['Touch points', env.touchPoints ? String(env.touchPoints) : 'None'],
    ['CPU threads', env.cores ? String(env.cores) : 'Hidden'],
    ['Memory', env.memory ? `About ${env.memory} GB` : 'Hidden'],
  ];
}
