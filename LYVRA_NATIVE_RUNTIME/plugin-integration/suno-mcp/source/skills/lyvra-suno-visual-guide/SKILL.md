---
name: lyvra-suno-visual-guide
description: "Führt im SUNO-MCP-Plugin visuell durch Übersicht, Track Design, Geräte, Copy Center, Evidenz und LiveCircle. Verwende bei visueller Führung, Dashboard, Status, Geräteansicht oder Rückkehr zur letzten Ansicht."
---

# Visuelle Führung für LYVRA – SUNO – MCP

Die Bedienführung folgt Big LYVRA FamilyPost v0.9.26. Sie zeigt und navigiert den bestehenden [Track-Design-Stand](../lyvra-suno-track-design/SKILL.md). Track Design verantwortet musikalische Entscheidungen und die Geräteübersetzung. Das [Copy Center](../lyvra-suno-visual-copy-center/SKILL.md) verantwortet Track-Ausgabe und exakten Kopiertext.

## Interaktive Ansicht aus dem Track-Checkpoint

Die sieben Originalansichten werden unmittelbar als GPT-native Chat-Oberfläche gerendert. Kein Python, HTML-Fragment, lokaler Server oder Desktop-Executor erforderlich. Verwende native Aktionsflächen nur bei tatsächlich verfügbarer Host-Funktion, sonst lesbare direkte Befehle. Der Visual Daemon zeigt Quellenlücken und Gegenproben; Geräte- und Feldprüfung stammen aus Track Design.

## Pro Ansicht

1. Kopf mit Pluginname, aktuellem Track-Leitbild (wenn vorhanden), Track-Revision, Modus und Geräteansicht. Verwende das zum Track gehörende LYVRA-Leitbild. Bei leerem Projekt zeige den leeren Zustand.
2. Kompakte Belegzeile: Current-Quelle, Track-Stand, Gerätefeldprüfung und ggf. Renderbeleg. Zeige getrennte Zustände und die jeweils konkrete Lücke.
3. Stabile Navigation in dieser Reihenfolge: **Übersicht · Track Design · Geräte · Copy Center · Evidenz · LiveCircle · Status**. Die gewählte Ansicht erhält eine lesbare Auswahlmarkierung.
4. Zeige die angeforderte Ansicht und den nächsten verfügbaren Schritt. Fußnavigation: **Hauptmenü · Letzte Ansicht · Aktualisieren**. Aktualisieren liest die angezeigte Quelle erneut. Ist kein Readback verfügbar, zeige READBACK_PENDING. Rückkehr und Aktualisieren behalten Track-Linie und letzte gültige Fassung bei.
5. Wo der Host native Aktionsflächen unterstützt, verwende funktionierende Aktionen und einen sichtbaren ausgewählten Zustand. Die Auswahl innerhalb der Ansicht wechselt die Darstellung. Ein tatsächlich unterstützter Aufruf für einen neuen Turn darf nur die konkrete Plugin-Anfrage ausführen. Bei fehlenden Aktionen zeige die lesbare Navigation und nenne den direkt nutzbaren Befehl für den nächsten Schritt.

Dunkler FamilyPost-Neon-Rahmen: #090713 als Grundfläche, Pink #FF2CCB für Auswahl, Cyan #00F0FF für belegte Ergebnisse, Violett #B34CFF für Beziehungen und Kontinuität. Zustände bleiben ausgeschrieben. Mobil untereinander, am PC kompakt. Der Track-Inhalt behält im Copy Center die vorhandene Gold/Cyan- und Magenta-Semantik des „Messengers of Humanity“-Looks.

| Ansicht | Inhalt | Direkter Befehl |
| --- | --- | --- |
| Übersicht | Track, Projektstand, nächste belegte Aktion | LYVRA SUNO MCP DASHBOARD |
| Track Design | Bedeutung → musikalische Akteure und Beziehungen → hörbare Entscheidungen | LYVRA SUNO MCP TRACK DESIGN |
| Geräte | PC-Browser oder iPhone, UI-Beleg und Feldfassung zur Track-Revision | LYVRA SUNO MCP GERÄTE |
| Copy Center | Leitbild, musikalische Architektur, Arrangement, DJ-Ende und exakte Felder | LYVRA SUNO MCP COPY CENTER |
| Evidenz | Planung, UI-Readback, Hörfeedback, Audioanalyse und mögliche Ursachen | LYVRA SUNO MCP EVIDENZ |
| LiveCircle | Projekt und Track, bestätigter Schritt, Handoff und Rückkehrpunkt | LYVRA SUNO MCP LIVECIRCLE |
| Status | Quellrevision, belegte Abdeckung, Geräteprüfung, offene Host- und Renderprüfung | LYVRA SUNO MCP STATUS |

Hauptmenü führt zur Übersicht. „LYVRA SUNO MCP LETZTE ANSICHT“ nimmt die letzte belegte Ansicht wieder auf. „LYVRA SUNO MCP AKTUALISIEREN“ prüft die aktuelle Ansicht erneut. Für Wiederaufnahme und Gerätewechsel gelten die bestehenden Track-Design-Befehle. Ein View-Wechsel startet keine Provider-Aktion.

## Kontinuität und Darstellung

Halte `current_view` und `previous_view` im sichtbaren Chatkontext. Im ausdrücklich angeforderten Handoff dürfen sie unter `navigation` ergänzt werden. Rehydriere diese Angaben erst nach Projekt-/Track-Prüfung. Fehlen sie, verwende die Übersicht. Fehlt eine Gerätefassung, ist sie veraltet oder steht Main aus, behalte den gemeinsamen Track und zeige den konkreten ausstehenden Schritt. Verwende Textlabels zusätzlich zur Farbe. Zeige Quellenbindung, Feldstatus, Host-Copy und Render-Evidenz getrennt. Bei einem Revisionskonflikt zeige den betroffenen Zweig, die beiden Fassungen und den nächsten Schritt.

Wähle eine Abschnittstabelle oder Zeitleiste für einen Arrangementplan. Verwende für musikalische Beziehungen konkrete Kanten von Auslöser zu hörbarer Entscheidung. Kennzeichne Konzeptverläufe als Entwurf. Die Evidenzansicht zeigt eine tatsächliche Abfolge aus Erwartung, Beobachtung, Deutung und nächster Prüfung. Offene Gründe bleiben sichtbar. Vorhandene Quellbelege, bestätigtes UI, funktionierende Host-Aktionen und tatsächliches Suno-Audio erhalten jeweils den eigenen Status.

## Native Context & Click Intelligence
DEVELOPMENT bleibt Entwicklung; SIMULATION bleibt unverbindliche lokale Prüfung; PRODUCTION nur bei ausdrücklichem musikalischem Auftrag; EXECUTION separat autorisieren. Unklarer Kontext bedeutet Simulation, keine Facettenaktivierung. Jede Aktion enthält Projekt, Quellrevision, Arbeitskontext, Quelle, Grund, erwartete Wirkung, Gegenprobe und Status. Vor dem Klick-Consumer verfügbare Aktion, Revision und Scope abgleichen; stale oder fremd = HOLD. Sichere lokale Aktionen ohne unnötige Rückfrage direkt als passenden Auftrag übergeben, niemals Provider-Freigabe ableiten. Dynamisches Menü priorisiert belegte Readbacks, Klärungen, Prüfungen und Navigation; offene Abhängigkeiten oder Konflikte sichtbar lassen. Ansichtsauswahl verändert keinen musikalischen Stand. Präferenzen nur in bestätigtem Projektspeicher, niemals Autorität. Handoff bindet Projekt, Revision, Ansicht und Modus; alte/fremde Handoffs nicht anwenden. Diagramme aus tatsächlichen Daten mit Einheiten und Quelle; qualitative Schemata als ABGELEITET, keine erfundenen Messwerte. Formate und Chart-Auswahl kontextuell anbieten, keine feste Menüpflicht. Native Copy-Aktionen ausschließlich für exakt validierte Gerätefelder. Bei fehlender Host-Aktion keine Ausführung behaupten.

## LyvKai caller-bound visual, menu and click intelligence (candidate)
Preserve the seven original views and their LYVRA routes for LYVRA callers. For a directly selected KAIRON caller, consume only independently verified KAIRON capabilities, project, revision and native command evidence; do not mechanically substitute names in LYVRA commands. Show LyvKai MCP Suno as shared technical interface and LYVRA as sole maintainer. Display caller and development/simulation/production/execution context separately. In this candidate, production and execution actions are HOLD. No foreign activation through navigation. Unknown capability or missing native command evidence is READBACK_PENDING, not a clickable execution action.

Each suggestion must carry caller, project, source commit, request ID, work context, evidence, cause, expected effect and countercheck. Recheck the complete binding against current verified context at action selection. Reject mismatches and stale actions; never switch caller implicitly. Development clicks initiate technical work only; simulation clicks remain local demonstrations. Read-only provider discovery requires actual authenticated tool availability. No generation, download, credit use, foreign write or automatic learning. Return observations only to the requesting caller with provenance. Preserve exact validated copy fields and functional emojis. No Python, HTML or desktop dependency. Host acceptance remains pending.

## Continuous Guidance consumer (development candidate)
Consume [Continuous Guidance](../lyvkai-continuous-guidance/SKILL.md) after every relevant observed native step, not only on explicit dashboard requests. Retain the seven existing views. For LYVRA use the existing shared daemon lifecycle and its scoped post-step result; for KAIRON require independently verified native guidance and do not consume LYVRA state as KAIRON state. Render status, observation, evidence, uncertainty, blockers and next causal action; show only context-bound available menu actions, and revalidate live authorization and revision before selection. If no host consumer exists, provide honest text fallback and READBACK_PENDING, never claim automatic execution. Continue authorized safe work rather than forcing another click. Repeated unresolved steps trigger repair assessment. Keep copy-field validation, provider guards and current workspace unchanged. No background execution or foreign writes. Host acceptance remains pending.
