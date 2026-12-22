# LYVRA Dashboard v0.3.3 — build status & deployment blocker

Date: 2026-12-22
Branch: `lyvra` (pushed to `origin/lyvra`)
Latest commit: `6d2a8455` — regression tests

## What is fixed in the repo (all committed, all verified)

### 1. Plugin version tiles read the pointer
`WEBLyvra/live/dist/dashboard/index.html` (42,336 B)

- Tiles `ACCOUNT PLUGIN` / `NATIVE RUNTIME` are no longer hardcoded; they carry
  `id="accountPluginVersion"` / `id="nativeRuntimeVersion"` plus hints.
- A v0.3.3 IIFE reads `LYVRA_NATIVE_RUNTIME/CURRENT_POINTER.json` (branch `lyvra`)
  at startup and on `online` / `visibilitychange`.
- Precedence: `current_original_release_binding_20261216` (native 0.1.100,
  account 0.13.96 — keyed `native` / `alive`) → falls back to
  `plugin_surfaces.native_runtime_version` / `account_plugin_version`
  (0.1.94 / 0.13.90) when the binding is partial → `OFFEN` with a reason on any
  failure, implausible value, or missing `plugin_surfaces`.
- The System tab's plugin-versions card is reset to `OFFEN` on failure so it can
  never display a stale READBACK.
- Footer states this build is later than `LYVRA_DASHBOARD_ONE.html` and that the
  backup is not the deployment source.

Verified with `tests/regression/dashboard-readback.js` — **16/16**, including the
binding override, the fallback, `OFFEN` on HTTP/network/implausible/missing, and
the absence of the old hardcoded `0.13.16` / `0.1.16`.

### 2. `/native-expression` distinguishes idle from outage
`LYVRA_PET/worker/build/worker-bundle.mjs` (route) + `LYVRA_PET/bridge/repository-event-source.mjs` (producer)

- The route returns 200 for `APPROVED`, `NO_APPROVED_EVENT`, `EXPIRED`,
  `NOT_CONFIGURED` and only 503 when `publicNativeSourceFailure()` reports
  `SOURCE_UNAVAILABLE` (with `diagnostic.category`).
- Root cause of the live 503: the carrier at `lyvra` HEAD is legitimately
  `{"status":"NONE","event":null}` — a valid idle state — but the deployed worker
  answered `503 {"status":"SOURCE_UNAVAILABLE","reason":"NATIVE_SOURCE_OR_APPROVAL_REJECTED"}`,
  which is indistinguishable from a real outage.
- The build script (`bridge/build-worker-bundle.mjs`) is explicit: it **only
  bundles, never deploys** ("Kein Upload und kein Live-Deployment").

Verified with `tests/regression/native-expression-status.js` — **14/14**, plus
`worker-status-mapping.js` **26/26**.

### 3. Pet UI surfaces the signed-pipeline reason
`WEBLyvra/live/dist/dashboard/pet-dashboard.js` (9,623 B)

- Reads the JSON before checking `response.ok`, so a normal status answer is not
  treated as an error; on transport/HTTP failure it sets an in-panel note
  (`Signed-Pipeline: HTTP 503 · ruhige Präsenz`) instead of silently resetting to
  a generic demo.
- `NO_APPROVED_EVENT` / `EXPIRED` stay quiet (normal idle, not an outage).
- `tests/regression/pet-signed-status.js` — **11/11**.

### 4. Pet backup alongside the dashboard backup
`backups/lyvra-pet/v1.0.2/`

- `LYVRA_PET_DASHBOARD_v1.0.2.html` — byte-identical to live `/pet/` (8,664 B,
  sha `472c79b4f2c77e8381d0536383ac929800e09a925adbad2979a265909098dff9`).
- `PET_RENDERER_v1.0.2/` — renderer + sprite manifest from `LYVRA_PET/browser/`.
- `SPRITE_SHA256.txt` — atlas `f5129134e46e492bf7ef34da83c0cd4c75f9f0051553cc60880b4ab47e1d6fba`
  (1,961,745 B, 1536×2288, 8×11 cells of 192×208), which also matches
  `LYVRA_PET/livecircle/CURRENT_STATE.json → active_asset_sha256`.
- The atlas binary is not duplicated (~1.9 MB); the hash is the integration anchor.

### 5. APP_CURRENT.json plugin versions refreshed
`LYVRA_PET/app/APP_CURRENT.json` — `plugin_surfaces` is now
native 0.1.100 / account 0.13.96 (the 2026-12-16 binding), with
`plugin_surfaces_previous` (0.1.54 / 0.13.49) and
`plugin_surfaces_source` (pointer head `c67da2fe`, binding
`current_original_release_binding_20261216`) recorded. It no longer contradicts
the pointer.

Also synced: `LYVRA_PET/livecircle/CURRENT_STATE.json` and
`LYVRA_PET/plugin-package/PLUGIN_INTEGRATION_CURRENT.json`.

## Deployment blocker — the live site is still the old build

The fixes are in git but **not deployed**. Verified by byte comparison:

| Artefact | Live (sha256 prefix) | Repo build (sha256 prefix) | Same? |
|---|---|---|---|
| `/` dashboard | `b8fe9745…` (38,427 B) | `9b042766…` (42,336 B) | **No** |
| `/pet-dashboard.js` | 8,508 B | 9,623 B | **No** (lacks error reason) |
| `/native-expression` | `503 SOURCE_UNAVAILABLE / NATIVE_SOURCE_OR_APPROVAL_REJECTED` | returns 200 for NONE carrier | **No** |
| `/pet/` | 8,664 B | 8,664 B | Yes |

Environment limits: no `wrangler` login (`~/.wrangler` absent, no
`CLOUDFLARE_API_TOKEN`), and `LYVRA_PET/bridge/build-worker-bundle.mjs` explicitly
does not upload. The dashboard is a separate Cloudflare Pages project
(`lyvra-dashboard`, deployment `b9c44d0a-fab2-478a-857c-68c700757100`) built from
`WEBLyvra/live` → `dist`.

To finish, from an environment with Cloudflare access:

1. Deploy the Cloudflare Pages project `lyvra-dashboard` from `lyvra` /
   root `WEBLyvra/live` / output `dist` (or push the Pages-deployed branch).
2. Redeploy Worker `lyvra-pet-plugin-ui` with the rebuilt bundle
   (`node LYVRA_PET/bridge/build-worker-bundle.mjs` then `wrangler deploy`).
3. Re-verify: `/` contains `id="accountPluginVersion"` and no `0.13.16`;
   `GET /native-expression` returns `200 {"status":"NO_APPROVED_EVENT",…}` while
   the carrier is `NONE`; `/pet-dashboard.js` contains `setSignedNote`.

## Not verified / not claimed

- No headless browser was available, so DOM-behaviour is verified by extracting
  and executing the real JS with stubs, not in a real browser. The repo's own
  audit note still applies: DOM readback does not establish sprite visual
  correctness, occlusion, accessibility, or button interaction.
- `sprite_visual_readback` remains `PENDING_USER_CONFIRMATION` in APP_CURRENT.
- Live deployment of the fixes is **unverified** (could not deploy).