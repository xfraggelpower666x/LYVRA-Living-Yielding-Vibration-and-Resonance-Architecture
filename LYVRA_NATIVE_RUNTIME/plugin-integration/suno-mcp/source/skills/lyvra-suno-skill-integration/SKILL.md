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
