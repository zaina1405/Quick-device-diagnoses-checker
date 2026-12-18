/**
 * Network — online state, connection details and a round-trip time.
 *
 * navigator.onLine says whether the device thinks it has a network.
 * navigator.connection (Chromium on Android mostly) gives a rough type and
 * speed estimate. Round-trip time is measured by fetching a small file from
 * this app's own address a few times. A true download speed test needs a
 * server to download from, which is a planned next step.
 */

export default {
  id: 'network',
  name: 'Network',
  symptom: 'wifi',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
  blurb: 'Checks you\'re online and measures how quickly this site responds.',
  intro: [
    'This checks whether the device is online and times a few quick requests to this site.',
    'Run it once on Wi-Fi and once on mobile data to compare.',
  ],
  detects: [
    'No connection at all',
    'Very slow response times (high latency)',
    'Connection type and estimated speed, in Chrome on Android',
  ],
  misses: [
    'Full download and upload speed (needs a test server)',
    'Wi-Fi signal strength and which band you\'re on',
    'Whether the problem is your device or the router (test another device on the same Wi-Fi)',
  ],
  support: () => ({ ok: true }),

  async run(ui) {
    const c = navigator.connection || {};
    ui.body.innerHTML = `
      <div class="readout">
        <div><b>${navigator.onLine ? 'Online' : 'Offline'}</b><span>Status</span></div>
        <div><b>${c.effectiveType ? c.effectiveType.toUpperCase() : '–'}</b><span>Speed class</span></div>
        <div><b>${c.downlink ? `${c.downlink} Mb/s` : '–'}</b><span>Estimated speed</span></div>
        <div><b id="n-rtt">…</b><span>Response time</span></div>
      </div>
      ${c.saveData ? '<p class="callout">Data Saver is on, which can make pages load more slowly.</p>' : ''}
      <p class="mute">Speed class and estimate only show in some browsers (mostly Chrome on Android).</p>`;

    if (!navigator.onLine) {
      ui.finish('issue', 'The device reports it\'s offline. Check that Wi-Fi or mobile data is on and airplane mode is off.');
      return;
    }

    // Time 5 small requests to this app's own page and take the median.
    const times = [];
    for (let i = 0; i < 5 && !ui.closed; i++) {
      const t0 = performance.now();
      try {
        await fetch(`${location.pathname}?ping=${Date.now()}-${i}`, { cache: 'no-store', method: 'HEAD' });
        times.push(performance.now() - t0);
      } catch { /* some hosts block HEAD or the request fails */ }
    }
    if (ui.closed) return;
    const rtt = document.getElementById('n-rtt');

    if (!times.length) {
      rtt.textContent = '–';
      ui.finish('pass', 'The device reports it\'s online. Response time couldn\'t be measured from here.');
      return;
    }
    times.sort((a, b) => a - b);
    const median = Math.round(times[Math.floor(times.length / 2)]);
    rtt.textContent = `${median} ms`;

    if (median > 800) {
      ui.finish('issue', `Online, but responses are slow (${median} ms). Move closer to the router, restart Wi-Fi, or compare with another device on the same network.`);
    } else {
      ui.finish('pass', `Online with a ${median} ms response time${c.effectiveType ? ` on a ${c.effectiveType.toUpperCase()}-class connection` : ''}.`);
    }
  },
};
