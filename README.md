# Device check

A free, open-source web app that helps students (and anyone) work out what's wrong with a phone, tablet or laptop before paying for a repair, and whether it's worth fixing. Built for a sustainability project to keep devices in use longer.

Plain HTML, CSS and vanilla JavaScript modules. No framework, no build step, no web fonts, no tracking. Every link is relative, so it runs from any static host (GitHub Pages, Netlify, Vercel) or a subfolder.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home. Leads with the tool: pick a device, jump to a common symptom or search the guides. Then how it works, what can be checked, sourced e-waste facts and a note on iPhone limits. |
| `checks.html` | Hardware checks: device info, a results summary, a tile per check (screen, touch, speakers, microphone, cameras, battery, motion, keyboard, network, vibration and more), copy report, clear results. `checks.html#run=<id>` opens a check straight away. |
| `troubleshoot.html` | Symptom troubleshooter. `troubleshoot.html#symptom=<id>&device=<phone\|tablet\|laptop>` jumps to a symptom. |
| `guides.html` | 58 repair guides with a device filter and search. `guides.html?q=…&d=…` starts filtered, `guides.html#<guide-id>` opens one guide. |
| `used.html` | Buying used: an inspection checklist with walk-away checks and a verdict, plus a Repair or replace calculator. |
| `photo.html` | AI diagnosis. A Plus feature; in this demo members get sample answers until a hosted service is set in `js/config.js` (`AI_PROXY_URL`, see `server/README.md`). Anyone can still use their own Gemini key. |
| `plus.html` | Device check Plus, the membership. Demo only: turning it on saves a flag in the browser, no payment or account. |
| `shop.html` | Parts shop with a made-up catalogue, 15% member prices and a cart. Checkout is switched off. |
| `support.html` | Technician sessions for Plus members: booking demo, sample profiles and a scripted demo chat. Nothing is sent. |
| `credits.html` | Photo credits for the shop. |
| `faq.html`, `privacy.html`, `404.html` | Questions, privacy, not found. |

## Run it locally

ES modules don't load from `file://`, so serve the folder:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

Camera, microphone and motion sensors only work on `https://` or `localhost`. To test on a phone, deploy it and open the https address.

## Project structure

```
*.html                  one file per page; header and footer markup is repeated in each
css/styles.css          all styles: tokens, light and dark themes, components
icon.svg                favicon and app icon
manifest.webmanifest    install details
sw.js                   service worker (offline support)
js/boot.js              tiny classic script in <head>: js class and saved theme, before first paint
js/site.js              shared behaviour: mobile menu, theme switch, sliding segmented controls, reveal, service worker
js/config.js            REPO_URL for the Privacy page
js/pages/*.js           one entry module per page
js/runner.js            opens a check in a sheet and gives it a small toolkit (ui)
js/tests/*.js           one file per hardware check (same shape, see tests/index.js)
js/troubleshooter.js    renders the decision tree in js/data/troubleshooter.js
js/guides.js            guide library and single-guide view (data in js/data/guides/)
js/faq.js               FAQ search (data in js/data/faq.js)
js/ai.js                optional photo diagnosis
js/data/tools.js        Buying used checklist, repair rules and sourced facts
js/device.js, store.js, ui.js   device detection, saved results, DOM helpers
```

## Editing the header or footer

Each page carries the full header and footer between `<!-- header:start … -->` / `<!-- header:end -->` and `<!-- footer:start … -->` / `<!-- footer:end -->`. Change one, then make the same change in every `.html` file. Only `aria-current="page"` differs between pages.

## Before you deploy

- Set `REPO_URL` in `js/config.js` so the Privacy page links to the source code.
- Bump `VERSION` in `sw.js` on every release, and keep its `PRECACHE` list in step if you add or remove files. Assets are served cache-first, so an unchanged version keeps serving old files.
- `404.html` uses relative links. If a host serves it for a missing URL inside a subfolder, it loads without styles; add `<base href="/your-path/">` to it if that matters for your host.
- If you add a Content-Security-Policy, allow `connect-src https://generativelanguage.googleapis.com` for photo diagnosis, and `style-src 'unsafe-inline'` (a few bar widths and colours are set inline by script).

## Adding a check

Create `js/tests/yourcheck.js` exporting an object with `id`, `name`, `icon`, `blurb`, `intro`, `detects`, `misses`, `support(env)` and `run(ui)`, then add it to `js/tests/index.js` and to `PRECACHE` in `sw.js`. Inside `run`, use `ui.body`, `ui.choose(question, options)`, `ui.layer()`, `ui.onClose(fn)` and finish with `ui.finish(status, note)`, where status is `pass`, `issue`, `blocked` or `unsupported`.

## Limits (by design of browsers, not this app)

Browsers can't read battery health, storage health, temperatures, or model and serial numbers. Safari and Firefox don't share battery level; iPhone and iPad don't allow vibration. The FAQ points people to the built-in tools that can.

## Photo diagnosis (optional, Gemini)

`js/ai.js` sends photos and screenshots to Google's Gemini API with the visitor's own API key (bring your own key, never ship one in the code). It is off until the visitor ticks the consent box, and the Privacy page explains what is sent. Google renames models often; update `DEFAULT_MODEL`, or visitors can type another under Advanced.
