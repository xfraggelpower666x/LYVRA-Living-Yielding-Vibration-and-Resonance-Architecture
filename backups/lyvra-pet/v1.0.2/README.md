# LYVRA Pet — Backup v1.0.2 (seit 2026-12-22)

Dieses Verzeichnis ist der Pet-Backup-Punkt neben
`backups/lyvra-dashboard/v0.3.2/`.

## Enthalten

- `LYVRA_PET_DASHBOARD_v1.0.2.html` — exakte Kopie von
  `WEBLyvra/live/dist/dashboard/pet/index.html` (die tatsächlich ausgegelieferte
  `/pet/`-Seite, 8.664 Bytes).
- `PET_RENDERER_v1.0.2/` — `pet.js`, `pet.css`, `pet-v1.html`,
  `sprite-manifest.json` aus `LYVRA_PET/browser/` (Renderer + Sprite-Manifest).
- `SPRITE_SHA256.txt` — Prüfsumme des aktiven Atlasses.

## Abgleich mit dem Live-Build

Alle Dateien wurden byte-genau gegen `https://dashboard.666soundsdesign-broadcaster.com/`
und `/pet/` geprüft (SHA-256) am 2026-12-22.

## Aktiver Sprite-Atlas

- Datei: `LYVRA_PET/browser/assets/spritesheet-extended.png`
- Größe: 1.961.745 Bytes, 1536 × 2288 RGBA, 8 × 11 Zellen (192 × 208)
- SHA-256: `f5129134e46e492bf7ef34da83c0cd4c75f9f0051553cc60880b4ab47e1d6fba`
- Entspricht `LYVRA_PET/livecircle/CURRENT_STATE.json` → `active_asset_sha256`

Der Atlas liegt **nicht** in diesem Backup-Verzeichnis (Binärgröße ~1,9 MB);
die Prüfsumme dient als Integrationsanker. Ein echter Binär-Backup sollte
separat (PFS/Storage) gehalten werden.

## Status

- Renderer-Code: VERIFIED (Repository + Live)
- Atlas-Binärdatei: VERIFIED (Git-Blob `0173a86b2cc2d352bbbfcbefaf1c4769c80893ce`)
- Deployment: `/pet/` auf dem Dashboard ist LIVE und byte-identisch
- Plugin-Binding: NONE (Portabilität erhalten)
- FREE_ONLY: TRUE

## Nicht enthalten / nicht behauptet

- Keine Behauptung eines sichtbaren Sprite-Readback durch den Nutzer
  (`sprite_visual_readback` = `PENDING_USER_CONFIRMATION`).
- Keine Ersatz-Bilddatei. Wenn der Atlas fehlt, bleibt der Fehler ein Fehler.