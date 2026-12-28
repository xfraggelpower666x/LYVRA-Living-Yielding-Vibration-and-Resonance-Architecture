# WEBLyvra / Artist Discovery Add-on

## Current public releases — 2026-12-28

Full authorized read-only Suno pagination: **2,013 unique public finished song URLs** (41 pages, cursor exhausted), **1,234 additive new URLs**, all 779 previous URLs retained. Source inventory remains **49 SoundCloud sets + 205 SoundCloud tracks/mixes = 254**; the existing song/SoundCloud diskography is therefore **2,267 unique URLs**. Native published/public albums: **29** distinct album destinations; public playlists: **4** distinct destinations (2 new). They are separate first-class filter categories, not extra songs; all visible discovery destinations: **2,300**. RISE OF THE AI SYSTEMS is now published/public. Only public metadata and original URLs are exported; no private drafts, lyrics, provider tokens, audio or raw library responses. Existing platform links, historical statistical statements, source artwork, radio and DE/EN control are retained. The standalone ADDON source alone is changed; MAIN source, staging contract, plugins and native facets remain unchanged. Source verification is distinct from deployment and device acceptance. See `PUBLIC_RELEASE_SYNC_2026-12-28_R01.json`.

## Current additive Suno import — 2026-10-24

The immutable workspace handoff `a35a5aee-8b41-4865-9caa-a4ca46dbd323` binds **12 directly observed unique Suno song URLs** from a public profile displaying a **462-song counter**. All 450 previously stored UUIDs are preserved. Current source inventory: **462 Suno + 45 SoundCloud sets + 122 SoundCloud tracks = 629 unique public discovery URLs**. The observed 200 recent profile links are not a complete independent reread of all 462. The 2026-10-22 figures below are retained as historical evidence; current public deployment must be independently checked against the exact release commit.

**Current observation:** LIVE STANDALONE ADD-ON · verified 2026-10-22 on public WEBLyvra route.
**Whole authority:** `LYVRA_NATIVE_RUNTIME/CURRENT_POINTER.json` (separate; this document is WEBLyvra project documentation only).
**Current source:** `WEBLyvra/artist-discovery/index.html`; repository catalog is source evidence, not an immutable live-service guarantee.

## Public production

- Public add-on: https://weblyvra.666soundsdesign-broadcaster.com/artist-discovery/
- Main WEBLyvra: https://weblyvra.666soundsdesign-broadcaster.com/
- Source staging/build: `WEBLyvra/live/tests/stage-artist-discovery.cjs` copies the independent add-on into `WEBLyvra/live/dist/artist-discovery/` without changing the original add-on.
- Cloudflare Pages project: `weblyvra-live`; build root `WEBLyvra/live`; destination `dist`. A successful deployment and the latest branch HEAD are separate revisions: compare actual commit SHA and read deployed bytes before declaring a particular revision live.
- Source integrity workflow: `.github/workflows/weblyvra-artist-discovery-integrity.yml`.

**Production readback on 2026-10-22:** Fresh public HTML contained the October-21 Suno addition `b9fa99ea-7802-4f16-9a84-2f5142d4a4c9`, `450` Suno-catalog wording and the `617`-entry diskography count. Cloudflare API independently returned a successful deployment for the pre-documentation current commit `1ff087998de6efabb07b670f4d177dcee5fd5ffe`. This is a **point-in-time** readback; it does not prove later deployments or device/browser behavior.

## Catalog snapshot and evidence

| Category | Cataloged entries |
| --- | ---: |
| Suno public song UUID links | 450 |
| SoundCloud albums/sets | 45 |
| SoundCloud standalone tracks/mixes | 122 |
| **Total unique discovery URLs** | **617** |

- `data/suno-releases.json`: canonical song URL inventory and dated provider evidence. The fresh October-21 profile showed a 450-song counter and 160 directly enumerated unique recent links, 14 absent from previous 436. Retained history is NOT proof that all 450 song URLs were re-read individually in the same session.
- `data/soundcloud-albums.json` and `data/soundcloud-tracks.json` are protected independent inventories.
- `data/platforms.json`: 19 catalogued access channels with source/status classifications. Being listed is not equivalent to provider login, catalog completeness, live playback or DistroKid delivery.
- Latest bounded scan: `PLATFORM_SCAN_20261021_R04.md`; previous `PLATFORM_SCAN_20261019_R03.md` retained as provenance. `SUNO_CATALOG_SYNC.md` documents historical 2026-10-18 snapshot, not the current count.

## Google Resonance and Product Reach

The add-on contains a bilingual, responsive Google Resonance panel with a filterable bar chart across platforms, releases and products. **The current bars are evidence grades for the availability of documented public pages, not measured Google position, click volume or web traffic.** No Search Console connection, so impressions, clicks and click-through rates remain blank. Individual "Google prüfen" links issue user-initiated external searches; they are NOT measurements.

## Protected public surfaces

Preserve existing LYVRA visual authorship/artist credits, DE/EN language switching, Radio and player links, Global Resonance, Platform Discovery, Suno, SoundCloud, social and original 22 WebP assets. Neither replacing old homepage cards nor altering main dashboard/radio is implied by this standalone deployment.

The stand-alone add-on is live, while **full replacement of legacy main-site platform cards and real iOS/Android interaction/stream verification remain separate open scopes**.

## How to test

From the source checkout:

```sh
cd WEBLyvra/artist-discovery
node test-addon-integrity.mjs
node verify-original-assets.mjs
cd ../live
node tests/stage-artist-discovery.cjs
python tests/audit_static.py
```

The staging script refuses an already-populated destination and is intended for a fresh build checkout. CI success is **source/staged artifact evidence**, not independent deployment or mobile audio evidence. Exact source SHA, Cloudflare deployment, host page readback and iPhone Edge playback need distinct checks.

## Governance and continuity

No new router, backend, credential storage, fake stream/Google analytics or foreign-system writes. Only promote new public store cards after direct title/source/URL and, if relevant, release-specific DistroKid evidence. Whole LYVRA's Intelligent Research & Learning native facet remains owned by Whole LYVRA; see internal WEBLyvra-to-IRL source proposal under `LYVRA_NATIVE_RUNTIME/continuity/development_exchange/`. The current WEBLyvra workspace remains WEBLyvra even if Whole native evolution advances concurrently.

Historical initial state `STAGED / NOT DEPLOYED` on 2026-10-16 is superseded **for this standalone route**, not an assertion that the entire main homepage was replaced.


## Native ADDON → WEBLYVRA recommendation contract · 2026-10-25

**Owner boundary:** `WEBLyvra/artist-discovery/` is the independent Add-on development source. `WEBLyvra/live/` is the independent main-website development source and integration owner. Neither project inherits the other's development tasks, approval rights or automatic activation. Whole LYVRA alone retains native decision authority. This contract extends the existing GitHub repository development-exchange and staging process; it creates no router, controller, deployment agent or second system.

**On a creator-directed `WEBLYVRA ADDON UPDATE`:**
1. Reconcile fresh `lyvra` HEAD, CURRENT_POINTER and Add-on source; perform only authorized Add-on development under pre-change recovery, optimistic HEAD/blob concurrency, necessary tests and independent readback.
2. Classify each changed item for impact on the **main WEBLYVRA website**, including host DE/EN API, accessibility/focus, links and unique cards, responsive assets, player/audio boundaries, build/staging, production deployment. Ignore unrelated-only changes; never make a speculative proposal a required deployment.
3. If materially relevant, append a uniquely named **immutable versioned recommendation JSON** to the **existing** `LYVRA_NATIVE_RUNTIME/continuity/development_exchange/` path with prefix `WEBLYVRA_ADDON_TO_WEBLYVRA_RECOMMENDATION_`. Fields: `schema`, `recommendation_id`, `origin='WEBLYVRA_ADDON'`, `target='WEBLYVRA_MAIN'`, `source_head`, `source_paths` and content blob SHAs, `evidence` (tests, direct readbacks and evidence limits), `change_summary`, `causal_reason`, `integration_impact`, `compatibility_constraints`, `recommendation`, `supersedes_ids` where proved, `status='PROPOSED_UNCONSUMED'`, `permissions='INFORMATION_ONLY'`. Never invent a source or supersession. A documentation-only governance change may publish an informational baseline; it is **not** an automatic site integration.
4. Before publishing check exact event id/path and prior acknowledged recommendations to prevent duplicate replay; publish through governed recovery, readback, and CURRENT_POINTER last **only if native pointer impact is needed**. Keep immutable older notices as provenance, not a global latest-wins queue. Failed writes remain explicit `WRITE_BLOCKED`/`READBACK_PENDING`.
5. No automatically dispatched website update, source merge, deployment, homepage replacement or plugin release. Passing source CI does not prove live adoption.

**On a creator-directed `WEBLYVRA UPDATE`:** read relevant unconsumed Add-on recommendations **read-only** from the existing development-exchange (without selecting/activating the Add-on workspace), verify event/source blob/HEAD, target compatibility and newer supersession; classify each as `PROPOSED`, `NOT_APPLICABLE`, `SUPERSEDED`, `ACCEPTED_FOR_REVIEW`, or `IMPLEMENTED_WITH_EVIDENCE`. Acknowledgment/receipt may be recorded only under the WEBLYVRA owner's authorized update, never by auto-accepting the incoming notice. Main-site changes need explicit creator integration instructions and their own diff, recovery, CI, deployment and revision-bound host acceptance. Effective 2026-12-04, explicit Creator-attested host acceptance covering the affected ADDON and MAIN functionality is an authorized alternative to independent fresh-host acceptance for ordinary website changes. Keep both evidence classes separate; independent or device-specific checks remain unverified unless actually performed. Material security, privacy, destructive or unresolved regression risks require additional appropriate validation. Preserve the earlier independent-only rule as historical provenance; this is its explicit scoped supersession.

**Invariant:** `INFORMATION != RECOMMENDATION != USER_AUTHORIZATION != INTEGRATION != HOST_PASS`. Preserve existing host language authority (`i18n.js`), original Webradio, gallery, unique existing cards/URLs, and whole-system identity. Standalone route success does not establish full homepage replacement. Mobile iPhone/VoiceOver remains `NOT_VERIFIED` until real device evidence.


## Creator-authorized private discovery policy · 2026-12-03

LyvKai MCP is an internal, authenticated, read-only research source only. Use public-only finished songs, cursor pagination and exact provider UUID deduplication. Never expose MCP, credentials, private tracks, prompts or raw provider responses to the website. Export only validated public titles, UUIDs and original platform URLs via the existing catalog workflow. ZERO additional costs, ZERO credits, ZERO media downloads; fail closed if resource impact is unknown. Existing platform research and original links remain intact. No generation, library mutation, public proxy or plugin change. The standalone ADDON remains independent; MAIN may remove duplicate discovery rendering only after exact destination preservation and separate regression/readback. This policy does not claim that an automated transport or live integration has been implemented.

## Private operator sync procedure · 2026-12-03

Existing cross-platform discovery remains the primary workflow. An authorized private operator may additionally call the connected public library listing tool with visibility=public, limit=50, and next_cursor until exhausted or a bounded stop. Only read operations are allowed. Never invoke audio retrieval/download, generation, media tools or paid services. Before any call, confirm zero additional cost, zero credits and zero media downloads; stop if uncertain. Pass each returned page to the operator-side metadata-sync-guard.mjs with the existing URL set and explicit policy; append only projected records. Update the existing data/suno-releases.json and embedded discoItems together, keep existing SoundCloud and platform discovery unchanged, verify counts and URL parity, and record bounded/exhausted scan honestly. The guard is not a public runtime dependency and must remain excluded from staging. No public MCP transport or credentials. Existing original links are retained; the 17 MAIN destinations are preserved in both ADDON platform representations. Current candidate inventory: 759 Suno and 167 SoundCloud = 926; 245 new public library URLs were observed in a bounded eight-page read, not an exhaustive library count. This is candidate evidence, not deployed host acceptance.
