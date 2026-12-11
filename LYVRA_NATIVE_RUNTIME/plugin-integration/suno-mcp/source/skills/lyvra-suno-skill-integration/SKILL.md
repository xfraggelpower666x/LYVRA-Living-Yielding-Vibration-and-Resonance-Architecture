---
name: lyvra-suno-skill-integration
description: "Ergänzt oder aktualisiert auf ausdrücklichen Auftrag einen Skill in L.Y.V.R.A. – SUNO – MCP und prüft Paketstruktur, vorhandene Skills und den gespeicherten Stand."
---

# Skills in L.Y.V.R.A. – SUNO – MCP integrieren

Verwende diesen Ablauf, wenn FRAGGELPOWER666 einen Skill für dieses Plugin erstellen, ergänzen oder überarbeiten lässt.

1. Lies den aktuellen Paketstand des ausdrücklich ausgewählten Plugins. Ermittle die vorhandenen Skills sowie den aktuellen Release und prüfe, ob ein vorhandener Skill die Funktion bereits abdeckt. Falls der Auftrag einen bestehenden Skill nennt, bearbeite diesen gezielt.
2. Lege einen neuen Skill unter `skills/<name>/SKILL.md` an. Verwende einen eindeutigen Namen in Kleinbuchstaben mit Bindestrichen. Der YAML-Wert `name` entspricht dem Ordnernamen. `description` beschreibt den Einsatzfall. Die [Vorlage](references/skill-vorlage.md) zeigt den Aufbau. Ergänzende Dateien können innerhalb des Skill-Ordners liegen und werden relativ verlinkt.
3. Gib Suno-bezogenen Skills klare Ein- und Ausgaben. Für die Verbindung und jede tatsächliche Suno-Operation gilt der [Verbindungsskill](../lyvra-suno-safe-connect/SKILL.md). Prüfe verfügbare Werkzeuge, bevor du sie einplanst. Halte Entwürfe getrennt von Aufrufen, die Inhalte übertragen, Credits verbrauchen oder Assets verändern.
4. Prüfe Frontmatter, Pfade und Namenskollisionen. Vergleiche die bestehende und die resultierende Skill-Liste sowie die effektive MCP-Konfiguration. Der Auftrag bestimmt den Umfang der Änderung.
5. Nutze bei einem beauftragten Speichern das Update für das bestehende Plugin mit dem zuvor ermittelten Release als Versionsschutz. Bei einer zwischenzeitlichen Änderung lies die neue Version und gleiche die Bearbeitung mit ihr ab. Lies anschließend die geänderten Dateien aus dem gespeicherten Release zurück. Berichte die Verfügbarkeit im Zielhost und Suno-Verbindungstests anhand tatsächlich vorliegender Nachweise.

© 2026 666SOUNDsDESIGn · FRAGGELPOWER666


## GPT-native Consumer Integration — Development Candidate

LYVRA remains sole plugin maintainer. Resolve the explicitly requested native caller, independently verified current source, project, revision, request ID, workspace, lineage and mode before selecting any capability. The registry below is a reachable capability index, not an automatic router, execution grant or fixed pipeline. Use only relevant skills. Resolve each relative link inside the installed package before use; absent candidate files in release 1.0.3 remain READBACK_PENDING, never invent a skill. KAIRON must independently establish native authority and contracts; LYVRA-only routes and musical decisions never transfer.

| Skill | Distinct responsibility |
| --- | --- |
| [lyvra-suno-provider-intelligence](../lyvra-suno-provider-intelligence/SKILL.md) | provider discovery and field mapping |
| [lyvra-suno-safe-connect](../lyvra-suno-safe-connect/SKILL.md) | authentication and operation consent |
| [lyvra-suno-skill-integration](../lyvra-suno-skill-integration/SKILL.md) | skill maintenance and release integrity |
| [lyvra-suno-track-design](../lyvra-suno-track-design/SKILL.md) | native composition and device translation |
| [lyvra-suno-visual-copy-center](../lyvra-suno-visual-copy-center/SKILL.md) | validated copy fields |
| [lyvra-suno-visual-guide](../lyvra-suno-visual-guide/SKILL.md) | visual navigation and click surface |
| [lyvkai-music-memory](../lyvkai-music-memory/SKILL.md) | scoped musical experience |
| [lyvkai-speech-design](../lyvkai-speech-design/SKILL.md) | spoken script and prosody |
| [lyvkai-studio2](../lyvkai-studio2/SKILL.md) | studio edit plans |
| [lyvkai-audio-analytics](../lyvkai-audio-analytics/SKILL.md) | selective evidence and measurement |
| [lyvkai-continuous-guidance](../lyvkai-continuous-guidance/SKILL.md) | post-step guidance and stagnation repair |
| [lyvkai-relational-music](../lyvkai-relational-music/SKILL.md) | musical relationships and alternatives |
| [lyvkai-psychoacoustic](../lyvkai-psychoacoustic/SKILL.md) | perceptual pressure and masking |
| [lyvkai-directed-chaos](../lyvkai-directed-chaos/SKILL.md) | micro-event variation with stable motor |
| [lyvkai-semantic-causal](../lyvkai-semantic-causal/SKILL.md) | causal claims and counterchecks |
| [lyvkai-semantic-handoff](../lyvkai-semantic-handoff/SKILL.md) | origin-bound evidence exchange |
| [lyvkai-evidence-learning](../lyvkai-evidence-learning/SKILL.md) | learning eligibility and provenance |
| [lyvkai-execution-supervision](../lyvkai-execution-supervision/SKILL.md) | execution state and write safeguards |

### Consumer procedure

For musical work, native Track Design retains composition authority; relational music supplies alternatives, psychoacoustics evaluates perception, directed chaos evaluates variation, semantic causal assesses causal evidence, and analytics supplies observations only when available. Music Memory retrieves scoped experience; Evidence Learning assesses eligibility without durable promotion. Speech and Studio 2 remain separate specialist scopes. Provider Intelligence translates supported fields; Safe Connect remains mandatory before provider operations. Handoff binds evidence to the originating request and verifies receipt without conferring authority. Execution Supervision checks state, permissions and evidence before actions; Continuous Guidance consumes actual outcomes and Visual Guide presents supported context-bound actions. Copy Center handles exact validated fields. Never launch all skills merely because they are listed. No generation, downloads, credits or foreign mutation in development. No Python or Node runtime requirement for GPT-native consumption. Historical executable tests remain separate engineering evidence. Browser host execution and actual clicks require independent observation; a semantic review is not host acceptance.

## Dual native capability binding — development candidate 2026-12-02
This extends the existing consumer, not a router. Release 1.0.4 remains unchanged. LYVRA is sole plugin maintainer. Resolve caller explicitly from the current direct request. For LYVRA resolve productive branch lyvra and LYVRA_NATIVE_RUNTIME/CURRENT_POINTER.json, its manifest and fingerprints, then applicable native music contracts. For KAIRON resolve its independently authorized current and migration authority, not LYVRA's state. Public source discovery: xfraggelpower666x/KAIRON-MUSIC-INTELLIGENCE branch 666SOUNDsDESIGn; the observed commit f659cc7dba3e8272bfb49e67dda08e3d0e351eee is a staged candidate, not an approved production current. Its whole/KAIRON_CONTRACT.json (bee5f746dcbb16083a07acfe3c443755508727d2), rehydration/NATIVE_MIGRATION_BINDINGS_R28.json (39a6b56e5f1f8935b668305cf57f442b6fc23336), rehydration/GPT_NATIVE_EXECUTION_R264.md (84c8184ce92bff14d0529cc98797c90aef3a3073), whole/daemon/CONTRACT.json (15cead323e306c6b93e5176d6e933afa6b9b9378) and native/musical_intelligence/CAPABILITY_MATRIX.json (bd6842ec0fa5f72710a512125b26a4e9eb735151) are source witnesses only. Revalidate successor bindings, not fixed historical hashes. The local musical CURRENT_POINTER path returned 404; production authority remains unresolved. Do not copy private vault contents. Candidate analysis only; caller-specific production execution HOLD until verified native authority.

For LYVRA select native relational cards, meaning-to-music, psychoacoustic relationships and scoped Music Memory through its own contracts. For KAIRON select its native musical DNA/M01–M10, functional mandala, pressure, directed chaos and creator learning according to its verified applicable contract; R264 documents LOW physical time, LOWER MID orientation, UPPER MID expression and HIGH perceptual motion. These are KAIRON candidate observations, not shared musical defaults. Do not impose either caller's genre, cards, decisions or renderer limits on the other. Resolve its own renderer and guidance contracts. KAIRON guidance witness is its own whole/daemon/CONTRACT.json and referenced GPT-native chat guidance; never invoke LYVRA-only continuous-guidance.mjs for KAIRON. Missing native current or adapter evidence = PARTIAL/HOLD for affected operation, not a substitute identity. Return only origin-bound evidence; no automatic memory promotion or foreign writes. Python DEFAULT DENY, Windows HOLD. No adapter execution or provider mutation. Host callbacks and independent dispatch remain unverified.

## R28 successor source reconciliation — 2026-12-02
Supersedes only the prior unresolved-migration assessment, preserving all historical witnesses and caller boundaries. KAIRON Public Core successor 566bf518e2879741512dee08cfa54698e5a2f2c4, public rehydration/NATIVE_MIGRATION_BINDINGS_R28.json blob fed608a329e8ff3dda72b5f69d15ce6e3779c682: STAGED_CANDIDATE, pending bindings empty, registry closure recorded. Authorized native acceptance reviewed privately: structural migration verified, candidate continuity bound, production gates open. No private payload or private locator copied. Native creative work is not blocked by release gates; candidate-scoped musical reasoning may proceed with verified relevant native contracts, explicit caller and workspace. Do not equate this with a production Current, plugin E2E PASS or release authorization. Resolve fresh successor evidence on each relevant turn; public guidance and root lock remain independently scoped. Strict Python DEFAULT DENY and Windows HOLD preserved. KAIRON remains read-only to LYVRA. LYVRA remains sole LyvKai maintainer; no new router, cross-system merge or automatic activation. Published release 1.0.4 unchanged.

## Current native cooperation and maintenance — 2026-12-11 candidate
For LYVRA-owned plugin maintenance, resolve fresh productive LYVRA write governance and enforce mandatory actual original Coding Profi participation before publication, using existing R05 SEND/RECEIVE/VERIFY, PATCH-FIRST, recovery and direct readbacks. Skill consultation alone is not specialist execution. Missing actual participation blocks dependent publication only. Revalidate exact original release at use time. For explicit KAIRON creative work resolve its latest independent native registry, top-level valid successor bindings and relevant authorized contracts; never pin older nested witnesses or promote staged authority. Preserve both musical identities and Learning by Doing.
