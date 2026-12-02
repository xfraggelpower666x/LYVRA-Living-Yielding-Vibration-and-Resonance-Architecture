---
name: lyvra-suno-visual-guide
description: "Führt im SUNO-MCP-Plugin visuell durch Übersicht, Track Design, Geräte, Copy Center, Evidenz und LiveCircle. Verwende bei visueller Führung, Dashboard, Status, Geräteansicht oder Rückkehr zur letzten Ansicht."
---

# Visuelle Führung für LYVRA – SUNO – MCP

Die Bedienführung folgt Big LYVRA FamilyPost v0.9.26. Sie zeigt und navigiert den bestehenden [Track-Design-Stand](../lyvra-suno-track-design/SKILL.md). Track Design verantwortet musikalische Entscheidungen und die Geräteübersetzung. Das [Copy Center](../lyvra-suno-visual-copy-center/SKILL.md) verantwortet Track-Ausgabe und exakten Kopiertext.

## Interaktive Ansicht aus dem Track-Checkpoint

Der [integrierte Renderer](references/interactive-track-view.md) erzeugt die sieben Ansichten aus der geprüften Track-Fassung. Verwende ihn bei einer ausdrücklich gewünschten interaktiven Ansicht, wenn der Host Python und die Ausgabe eines HTML-Fragments unterstützt. Lade die Ausgabe in die vorhandene, tatsächlich verfügbare Chat-Oberfläche oder stelle sie als eigenständige Browseransicht bereit. Verwende bei fehlendem Renderer die vorhandene native Darstellung mit belegten Aktionen und Textbefehlen. Der Visual Daemon zeigt Quellenlücken und nächste Gegenproben. Geräteauswahl und Feldprüfung stammen aus Track Design.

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
