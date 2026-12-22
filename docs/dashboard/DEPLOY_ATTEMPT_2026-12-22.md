# Deploy request: what I verified and why I could not deploy

Request: "Jetzt Bitte deployen und live verifizieren" (2026-12-22)

## Bottom line

I could not deploy and could not verify live, because this environment has no
Cloudflare credentials and no CI deploy path exists in the repository. Every
check below was run to confirm that rather than assume it.

## What I checked

### 1. No Cloudflare authentication available
- `~/.wrangler` does not exist.
- No `CLOUDFLARE_API_TOKEN` / `CF_API_TOKEN` / `CF_ACCOUNT_ID` in the environment.
- `wrangler whoami` → "You are not authenticated. Please run `wrangler login`."
- No credentials were guessed or created.

### 2. No CI workflow deploys anything
- 27 workflows on `lyvra`; all are audits, readonly probes or regressions.
  Example: `lyvra-pet-source-diagnostics.yml` verifies the bridge source and
  asserts "no production deployment or foreign writes".
- `audit-cloudflare-authority-worker.yml` is explicitly read-only
  (`WORKER_MUTATION=FALSE`, `DEPLOY_EXECUTED=FALSE`) and deploys a different
  worker (`lyvrasystem`), not `lyvra-pet-plugin-ui`.
- `deploy-personal-main-system-authority-worker.yml` uses repo secrets
  `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`, but that is not the Pet
  plugin and I cannot read repo secrets.
- `weblyvra-artist-discovery-integrity.yml` runs only source integrity +
  static audits; its own summary says CI "do not prove Cloudflare deployment".
- `lyvra-dashboard-dev-visual.yml` appears in the Actions list but returns 404
  from the raw URL on both `main` and `lyvra` — it is not in the repository.

### 3. The documented deploy path is the Cloudflare dashboard / Git integration
`WEBLyvra/deployment/CLOUDFLARE_DEPLOYMENT.md`:
- Produktionsbranch `lyvra`, root `WEBLyvra/live`, output `dist`, framework None.
- Build: `python tests/audit_static.py && node tests/verify-runtime.cjs && node tests/verify-explorers.cjs`
- "Git-Integration in Cloudflare einrichten"
- "Keine API-Schlüssel im Repository erforderlich."
- "Direkter Cloudflare-Dashboard-Zugang und unabhängiger HTTP-Readback sind
  weiterhin nicht verfügbar."

`cloudflare-pages-plan.json` is for project `weblyvra-live`
(weblyvra.666soundsdesign-broadcaster.com); the dashboard's own build
configuration is recorded as `NOT_READBACK`.

## What is done and verified (not deployed)

Fixes are committed on `lyvra` and pushed:
- `6d2a8455` regression tests (dashboard readback 16/16, native-expression 14/14,
  pet signed-status 11/11, worker status mapping 26/26)
- `3fd6362e` this documentation

Live-vs-repo byte comparison still shows the old artefacts:

| Artefact | Live | Repo build |
|---|---|---|
| `/` dashboard | 38,427 B sha `b8fe9745…` | 42,336 B sha `9b042766…` |
| `/pet-dashboard.js` | 8,508 B | 9,623 B |
| `/native-expression` | 503 `NATIVE_SOURCE_OR_APPROVAL_REJECTED` | returns 200 for NONE carrier |
| `/pet/` | 8,664 B | 8,664 B (identical) |

## What needs to happen (owner, in a Cloudflare-authenticated session)

Option A — Git integration (no secrets needed):
1. Cloudflare dashboard → Pages project for the dashboard (not `weblyvra-live`;
   its config is `NOT_READBACK`). Confirm it watches branch `lyvra` with root
   `WEBLyvra/live` and output `dist`, build command
   `python tests/audit_static.py && node tests/verify-runtime.cjs && node tests/verify-explorers.cjs`.
2. Trigger a redeploy for the latest `lyvra` commit `3fd6362e`.
3. For the Worker `lyvra-pet-plugin-ui`: `node LYVRA_PET/bridge/build-worker-bundle.mjs`
   then `wrangler deploy` (the build script bundles only — it never deploys).

Option B — if an API token is supplied to this environment later:
`wrangler pages deploy WEBLyvra/live/dist --project-name <dashboard-project>`
and `wrangler deploy` in `LYVRA_PET/worker`.

## Live verification commands (after deploy)

```
curl -sS https://dashboard.666soundsdesign-broadcaster.com/ | grep -c 'id="accountPluginVersion"'   # expect 1
curl -sS https://dashboard.666soundsdesign-broadcaster.com/ | grep -c '0.13.16'                        # expect 0
curl -sS https://dashboard.666soundsdesign-broadcaster.com/pet-dashboard.js | grep -c setSignedNote   # expect 1
curl -sS https://lyvra-pet-plugin-ui.digital-underground-connected.workers.dev/native-expression     # expect 200 NO_APPROVED_EVENT while carrier is NONE
```

Expected `/native-expression` body while `LYVRA_PET/runtime/APPROVED_EXPRESSION_CURRENT.json`
is `{"status":"NONE","event":null}`:
`{"status":"NO_APPROVED_EVENT", ...}` with HTTP 200 — not 503.

## Not done / not claimed
- No deployment executed. No live verification performed.
- I did not attempt to bypass authentication or read secrets.