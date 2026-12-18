# AI diagnosis service (optional)

Device check is a static site, so it can't keep an API key secret: anything
the browser downloads is public. This folder holds a small Cloudflare Worker,
`worker.js`, that keeps the Gemini API key on the server and answers the
site's Plus members.

Nothing here is deployed. While `AI_PROXY_URL` in `js/config.js` is empty,
the site never calls this service: Plus members get a clearly labelled,
pre-written sample answer and their photos stay on their device. Anyone can
still get a real answer with their own Gemini key, which goes straight from
their browser to Google.

## What it does

`POST /diagnose` with JSON:

```json
{ "images": [{ "mime": "image/jpeg", "data": "<base64>" }], "device": "phone", "note": "Cracked screen. Dropped it" }
```

It checks the request (up to 4 images, 4 MB of image data in total, JPEG,
PNG, WebP or HEIC, a note under 1,000 characters), sends it to Google's
Gemini `generateContent` API asking for JSON, and returns:

```json
{
  "summary": "…",
  "likely": [{ "issue": "…", "confidence": "high", "why": "…" }],
  "next_steps": ["…"],
  "see_a_pro": false
}
```

`OPTIONS /diagnose` answers the browser's CORS preflight. Only the origins in
`ALLOWED_ORIGIN` get CORS headers; every other origin gets a 403.

The Worker doesn't store anything and never logs request bodies, images or
notes. On a failure it logs only Google's HTTP status.

## Deploy

You need a Cloudflare account, Node.js and Wrangler (`npm install -g wrangler`),
plus a Gemini API key from Google AI Studio. For a public service, use a key
from a Google Cloud project with billing and a budget alert, because the free
tier lets Google use what you send to improve its products.

1. Add a `wrangler.toml` next to `worker.js`:

   ```toml
   name = "device-check-ai"
   main = "worker.js"
   compatibility_date = "2026-12-01"

   [vars]
   ALLOWED_ORIGIN = "https://YOUR-NAME.github.io"
   # GEMINI_MODEL = "gemini-3.5-flash-lite"
   ```

   `ALLOWED_ORIGIN` is the site's origin only (scheme and host, no path, no
   trailing slash). Separate several with commas, for example
   `https://you.github.io,http://localhost:8000` while testing.

2. Store the key as a secret, so it never sits in a file:

   ```sh
   wrangler secret put GEMINI_API_KEY
   ```

3. Deploy:

   ```sh
   wrangler deploy
   ```

   Wrangler prints the Worker's address, such as
   `https://device-check-ai.YOUR-SUBDOMAIN.workers.dev`.

4. Put that address (without `/diagnose`) in `js/config.js`:

   ```js
   export const AI_PROXY_URL = 'https://device-check-ai.YOUR-SUBDOMAIN.workers.dev';
   ```

   Then update `privacy.html` to say the hosted service is on, and publish the
   site.

## Model and API

The Worker uses `gemini-3.5-flash-lite` by default, the same model as the
bring-your-own-key path in `js/ai.js`. Set `GEMINI_MODEL` to change it when
Google retires a model. It calls
`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
with the key in the `x-goog-api-key` header, and asks for JSON with
`generationConfig.responseFormat`. If the API rejects that field, it tries once
more with the older `responseMimeType` and `responseJsonSchema` fields. Google
now labels `generateContent` as legacy next to its newer Interactions API;
check Google's docs before a launch.

## Limitations (read before turning it on)

- **Membership is not checked.** The demo has no accounts: Plus is a flag in
  each visitor's own browser, so there's nothing a server could verify. The
  CORS allowlist only stops other websites from calling the service from a
  browser. Anyone can still call it directly, with curl for example, and
  spend your Gemini quota.
- **No rate limiting.** One person could send thousands of requests.
- A real launch needs sign-in (for example a signed session token that the
  Worker checks), per-user rate limits (Cloudflare's Rate Limiting binding or a
  Durable Object counter) and a spending cap on the Google Cloud project.
- Photos pass through Cloudflare and go to Google. Google's terms apply to what
  it receives, and the privacy page must say so before the service is turned on.
- The answer is AI-generated and can be wrong. The site says so under every
  answer.
