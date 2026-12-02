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
