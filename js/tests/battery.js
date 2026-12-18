/**
 * Battery and charging — level, charging state and a live charger test.
 *
 * The Battery Status API (navigator.getBattery) only exists in Chromium
 * browsers (Chrome, Edge, Samsung Internet). Safari and Firefox removed it
 * for privacy. No browser exposes battery *health*; see the FAQ for the
 * built-in tools that do.
 */

export default {
  id: 'battery',
  name: 'Battery and charging',
  symptom: 'not-charging',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 11v2"/><path d="M11 8.5L8.5 12H12l-2.5 3.5"/></svg>',
  blurb: 'Shows battery level and checks the charger, cable and port by plugging in.',
  intro: [
    'You\'ll see the battery level, then be asked to plug in (or unplug) your charger.',
    'If the device notices within 30 seconds, your charger, cable and charging port are working.',
  ],
  detects: [
    'Whether the device notices a charger being plugged in (cable, charger and port)',
    'Current battery level and charging state',
    'Rough time to full or empty, when the system shares it',
  ],
  misses: [
    'Battery health or wear (maximum capacity): no browser can read it',
    'Swelling, overheating or damage (look and feel for these)',
    'Charging speed in watts',
  ],
  instead: 'On iPhone, open Settings > Battery > Battery Health. On a Mac, open System Settings > Battery. On Windows, run "powercfg /batteryreport" in a terminal. The FAQ lists more.',
  support(env) {
    if ('getBattery' in navigator) return { ok: true };
    return {
      ok: false,
      reason: env.apple
        ? 'iPhones and iPads don\'t share battery information with websites, in any browser.'
        : `${env.browser === 'Unknown' ? 'This browser' : env.browser} doesn't share battery information with websites. Chrome, Edge and Samsung Internet do.`,
    };
  },

  async run(ui) {
    let battery;
    try {
      battery = await navigator.getBattery();
    } catch {
      ui.finish('blocked', ui.env.framed
        ? 'Battery information was blocked because this page is inside a preview frame. Open the app from its own web address.'
        : 'The browser refused to share battery information.');
      return;
    }

    const fmt = (s) => (Number.isFinite(s) && s > 0
      ? `${Math.floor(s / 3600)}h ${Math.round((s % 3600) / 60)}m` : '–');
    const startCharging = battery.charging;

    ui.body.innerHTML = `
      <div class="readout">
        <div><b id="b-level"></b><span>Battery level</span></div>
        <div><b id="b-state"></b><span>Status</span></div>
        <div><b id="b-time"></b><span id="b-time-l">Time left</span></div>
      </div>
      <p class="q" id="b-ask"></p>
      <div class="meter"><i id="b-wait" style="background:var(--ink)"></i></div>`;
    const $ = (id) => ui.body.querySelector(id);
    const draw = () => {
      $('#b-level').textContent = `${Math.round(battery.level * 100)}%`;
      $('#b-state').textContent = battery.charging ? 'Charging' : 'On battery';
      $('#b-time-l').textContent = battery.charging ? 'Time to full' : 'Time left';
      $('#b-time').textContent = fmt(battery.charging ? battery.chargingTime : battery.dischargingTime);
    };
    draw();

    // A desktop PC (no battery) usually reports 100% and charging forever.
    if (battery.level === 1 && battery.charging && battery.chargingTime === 0 && ui.env.type === 'laptop') {
      $('#b-ask').textContent = '';
      ui.body.querySelector('.meter').remove();
      const a = await ui.choose('This reads like a device without a battery (or one that\'s full on charge). Does this device have a battery?', [
        { label: 'No, it\'s a desktop', value: 'none', kind: 'dark' },
        { label: 'Yes, keep testing', value: 'go' },
      ]);
      if (a === 'none') { ui.finish('unsupported', 'No battery to test on this device.'); return; }
      ui.body.innerHTML += '<div class="meter"><i id="b-wait" style="background:var(--ink)"></i></div>';
    }

    $('#b-ask').textContent = startCharging ? 'Unplug the charger now' : 'Plug in the charger now';
    battery.addEventListener('levelchange', draw);

    // Wait up to 30 s for the charging state to flip.
    const changed = await new Promise((resolve) => {
      const onChange = () => { draw(); if (battery.charging !== startCharging) done(true); };
      const started = Date.now();
      const timer = setInterval(() => {
        const p = Math.min(1, (Date.now() - started) / 30000);
        const bar = $('#b-wait');
        if (bar) bar.style.width = `${p * 100}%`;
        if (p >= 1) done(false);
      }, 250);
      function done(v) {
        clearInterval(timer);
        battery.removeEventListener('chargingchange', onChange);
        resolve(v);
      }
      battery.addEventListener('chargingchange', onChange);
      ui.onClose(() => done(false));
      ui.actions([{ label: 'It\'s not reacting', onClick: () => done(false) }]);
    });
    battery.removeEventListener('levelchange', draw);
    if (ui.closed) return;

    if (changed) {
      ui.finish('pass', `The device noticed the charger ${startCharging ? 'being unplugged' : 'being plugged in'}, so the charger, cable and port are working. Battery at ${Math.round(battery.level * 100)}%.`);
    } else {
      ui.finish('issue', 'The device didn\'t notice the charger change. Try a different cable and charger, and check the port for lint. If nothing works, the charging port or battery may need a repair.');
    }
  },
};
