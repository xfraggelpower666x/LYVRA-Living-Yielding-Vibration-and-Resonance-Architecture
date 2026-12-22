# LYVRA Dashboard v0.3.3 — build & deployment status

Date: 2026-12-22
Build commit: `30f59500` (HEAD on `lyvra`)

## What was built and verified

All four requested fixes are committed and pushed to `lyvra`:

1. **Version tiles read the pointer** — `WEBLyvra/live/dist/dashboard/index.html`
   - Tiles no longer hardcode 0.13.16 / 0.1.16.
   - Reads `LYVRA_NATIVE_RUNTIME/CURRENT_POINTER.json` (branch `lyvra`).
   - Prefers `current_original_release_binding_20261216` (native 0.1.100,
     account 0.13.96 — the account entry is keyed `alive` in the pointer).
   - Falls back to `plugin_surfaces` (0.1.94 / 0.13.90) when the binding is
     partial/absent.
   - On failure or implausible values: `OFFEN` + reason, never a stale release.
   - The System tab's "Plugin-Versionen" card is reset to OFFEN so it can never
     show a stale READBACK.
   - Footer notes: this v0.3.2 live build vs. the `backups/lyvra-dashboard/v0.3.2`
     snapshot, and Pet sprite provenance.

2. **Pet backup** — `backups/lyvra-pet/v1.0.2/`
   - `LYVRA_PET_DASHBOARD_v1.0.2.html` (byte-identical to live `/pet/`)
   - `PET_RENDERER_v1.0.2/` (pet.js/pet.css/pet-v1.html/sprite-manifest.json,
     byte-identical to `LYVRA_PET/browser/`)
   - `SPRITE_SHA256.txt` (`f5129134…`, 1.961.745 bytes, 1536×2288, 8×11 cells)
   - The atlas binary itself is intentionally not duplicated (~1.9 MB);
     the hash is the integration anchor.

3. **`/native-expression` distinct statuses** — `LYVRA_PET/worker/build/worker-bundle.mjs`
   - `NO_APPROVED_EVENT` (HTTP 200) for malformed/unapprovable carriers:
     "Native approval missing", "Invalid public expression",
     "Dedicated native publication required".
   - `SOURCE_UNAVAILABLE` (HTTP 503) with `diagnostic.category` only for real
     GitHub/transport failures (403/429/5xx, invalid HEAD, unexpected errors).
   - Handler no longer hardcodes 503.

4. **Pet UI surfaces the reason** — `WEBLyvra/live/dist/dashboard/pet-dashboard.js`
   - Catch now sets the signed-pipeline note (`Signed-Pipeline: HTTP 503 … ·
     ruhige Präsenz`) instead of silently resetting to a generic demo.
   - `NO_APPROVED_EVENT` / `EXPIRED` stay quiet (normal idle, not an outage).
   - The note is inserted inside the Pet panel, not `<body>`.

5. **Evidence files refreshed** — `LYVRA_PET/app/APP_CURRENT.json` and
   `LYVRA_PET/livecircle/CURRENT_STATE.json` and
   `LYVRA_PET/plugin-package/PLUGIN_INTEGRATION_CURRENT.json` now carry
   0.1.100 / 0.13.96 with previous values preserved and the pointer binding
   recorded. Historical receipts keep their original values as provenance.

## Verification

- `tests/regression/dashboard-readback.js` — 12/12
- `tests/regression/pet-signed-status.js` — 11/11
- `tests/regression/worker-status-mapping.js` — 26/26
- Build pipeline (`stage-artist-discovery.cjs`, `audit_static.py`,
  `verify-runtime.cjs`, `verify-explorers.cjs`) — all PASS.

## Deployment — NOT YET LIVE

The live `https://dashboard.666soundsdesign-broadcaster.com/` still serves the
OLD build (SHA-256 `b8fe9745f6f8…`, same as commit `c67da2fe`). The new build
is `9b042766ce6c…`.

Pushed commits do not appear to have triggered a Cloudflare Pages deployment
for project `lyvra-dashboard` (deployment id `b9c44d0a-fab2-478a-857c-68c700757100`).
No Cloudflare API token or wrangler session is available in this environment,
so a deploy cannot be performed from here.

Next step (owner): trigger a redeploy of Cloudflare Pages project
`lyvra-dashboard` from `lyvra` / root `WEBLyvra/live` / output `dist`, then
re-read `/` and confirm `accountPluginVersion` is present and
`v0.3.3: plugin versions` is in the inline script.