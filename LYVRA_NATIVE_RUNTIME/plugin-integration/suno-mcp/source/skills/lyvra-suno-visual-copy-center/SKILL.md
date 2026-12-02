---
name: lyvra-suno-visual-copy-center
description: "Standardansicht im Suno-MCP-Plugin für fertige Track-Entwürfe, visuelle Track-Ansichten und vollständige Suno-Promptpakete. Zeigt musikalische Architektur, Arrangement, DJ-Ende und exakt kopierbare Suno-Felder im dunklen LYVRA-Look."
---

# LYVRA Track-Ansicht und Suno Copy Center

Diese Ansicht gehört zur Präsentation des Suno-MCP-Plugins. Verwende Trackdaten und Promptfelder, die der Nutzer liefert oder in der aktuellen Aufgabe erarbeitet. Übernimm belegte native LYVRA Track Design Ergebnisse mit ihren musikalischen Entscheidungen, Feldregeln und Modi. GitHub Current des produktiven Branches `lyvra` ist die Autorität für native LYVRA-Vorgaben. Wenn dafür ein notwendiger Readback fehlt, nenne `READBACK_PENDING` und die konkrete Lücke. Ein vorhandenes Promptpaket lässt sich dennoch als bereitgestellter Entwurf anzeigen und prüfen. Der [Suno-Verbindungsskill](../lyvra-suno-safe-connect/SKILL.md) gilt für tatsächliche Provider-Operationen.

Im geführten Plugin-Ablauf bildet diese Ausgabe die Ansicht **Copy Center**. Verwende die [visuelle Führung](../lyvra-suno-visual-guide/SKILL.md) für Navigation und Rückkehr und dieses Track-Layout für das Ergebnis.

## Standardlayout nach „Messengers of Humanity“

Wende diesen Stil bei der ersten vollständigen Track-Ausgabe oder beim Zusammenstellen eines vollständigen Promptpakets im Suno-MCP-Plugin automatisch an. Eine ausdrücklich gewünschte Text-, Einzel- oder Kompaktansicht hat Vorrang. Einzelne Feldkorrekturen und Verbindungsfragen bleiben kompakt.

1. **Trackkopf und Leitbild.** Titel in kräftiger weißer Typografie, darunter eine schmale Zeile mit bekannten Angaben wie Modus, Renderer oder Genre. Platziere ein breites, trackbezogenes Leitbild direkt darunter. Wenn Bildfunktionen verfügbar sind, leite seine Bildsprache aus den Motiven, der emotionalen Bewegung und den Klangentscheidungen des aktuellen Tracks ab. Unter dem Bild folgen kurze Absätze zum musikalischen Konzept.
2. **Musikalische Architektur.** Eine kompakte Karte mit bekannten Eckdaten wie BPM und Ziellaufzeit. Bei einem musikalisch begründeten Dialog stelle die beiden Verläufe mit direkt beschrifteten Linien in Gold und Cyan auf einer dunkelblauen Fläche dar. Wähle bei anderen Tracks die zum Material passende Darstellung. Darunter erläutern farblich unterscheidbare, ausgeschriebene Labels LOW, MID, HIGH und VOICE die hörbar geplanten Rollen.
3. **Dauer und Ende.** Zeige den vollständigen Abschnittsplan auf einer dunklen Karte. Sind Taktzahlen oder Zeiten pro Abschnitt vorhanden, verwende vertikale Balken in Magenta mit lesbaren Labels und einer beschrifteten Einheit. Zeige dabei auch das DJ-Ende, sofern es geplant ist.
4. **Suno Copy Center.** Zeige zuerst eine kompakte Titelkarte, dann die hohen Promptkarten in der unten festgelegten Reihenfolge. Feldname links, geprüfter Zähler rechts, vollständiger Feldtext darunter und je Feld eine breite, gut erreichbare Kopieraktion. Verwende einen grünen Zähler für einen tatsächlich geprüften Wert innerhalb des Limits und ein ausgeschriebenes Warnsignal für eine Überschreitung. Lange Lyrics bleiben vollständig zugänglich.

Nutze, soweit der Host die Gestaltung zulässt, eine fast schwarze Grundfläche, dunkle Karten mit dünnen zurückhaltenden Rahmen, leicht gerundete Ecken und klare weiße Typografie. Gold und Cyan unterstützen die musikalischen Beziehungen, Magenta markiert die Arrangementbalken. Die vier Bereiche bleiben auf kleinen Bildschirmen untereinander. Die Referenz gibt Anordnung und visuelle Hierarchie vor. Bildmotiv, Tracktext und Diagrammdaten stammen aus dem aktuellen Track.

Wenn der Host keine gestalteten Karten anbietet, erhalte dieselbe Reihenfolge mit Markdown, einem verfügbaren Trackbild, geeigneten Diagrammen oder Tabellen und vollständigen einzelnen Codeblöcken. Rendere nur Bedienelemente, deren Funktion die verfügbare Oberfläche tatsächlich unterstützt.

## Track-Ansicht

- **Kopf und Leitbild.** Zeige den Tracktitel sowie nützliche Angaben wie Modus, Genre, Tempo, Tonart, Ziellaufzeit und Ausgabekontext, soweit bekannt. Verwende ein zum aktuellen Track gehörendes Bild, wenn es vorliegt oder für die Aufgabe verfügbar ist. Erkläre knapp, wie Motiv, Emotion und Klang zusammenhängen. Behandle das Bild als Konzeptdarstellung. Nutze die Bildidee eines früheren Tracks nur bei ausdrücklich gewünschter Fortsetzung.
- **Musikalische Architektur.** Zeige die für diesen Track entscheidenden Beziehungen zwischen LOW, MID, HIGH, Stimmen, Instrumenten, Raum und FX. Erkläre ihre Folgen für Puls, Druck, Bewegung, Spannung oder Auflösung. Nutze eine Grafik nur, wenn diese Beziehungen dadurch verständlicher werden. Benenne die Reihen und Einheiten. Eine qualitative Skizze trägt die Kennzeichnung **Konzeptverlauf**. Gemessene Reihen benötigen tatsächliche Audiodaten mit Quelle und Zeitbasis.
- **Dauer und Ende.** Zeige geplante Abschnitte, Takte oder Zeiten und den Übergang zum DJ-Outro. Hebe einen belegten Vocal-Endpunkt und die Schlusslandung hervor. Nutze ein Balkendiagramm bei vollständigen geeigneten Zahlen, sonst eine kompakte Abschnittstabelle. Die Laufzeit eines Plans bleibt ein Zielwert; eine gerenderte Laufzeit setzt belegtes Audio voraus.
- **Copy Center.** Stelle konkrete Suno-Felder in der Reihenfolge Title → Extended → optional My Taste, falls gewählt → bestätigte Suno-Bedienelemente → Drift Forecast, falls begründet → Style → Lyrics/Structure dar. Bedienelemente und Drift Forecast erscheinen als Hinweise außerhalb kopierbarer Promptfelder. Der gewählte Renderer sowie bestätigte Bedienelemente bleiben geräte- und kontextbezogen.

## Kopieren und prüfen

Zeige die Felder in kompakten, auf Mobilgeräten gestapelten Karten, wenn der Host diese mit funktionsfähigen Einzelaktionen anbietet. Jede Kopieraktion verwendet ausschließlich den vollständigen Inhalt des zugehörigen Felds. Bei fehlenden Karten oder Kopieraktionen verwende pro Feld einen eigenen Codeblock mit Beschriftung und Zählung außerhalb des Blocks. Stelle lange Lyrics vollständig bereit. Eingebettete Codezäune werden durch einen längeren äußeren Zaun geschützt.

Zähle die endgültigen Feldinhalte in UTF-16-Codeeinheiten einschließlich Leerzeichen, Emojis und Zeilenumbrüchen. Zeige `Ist / Limit` nur nach tatsächlicher Berechnung. Verwendete Standardgrenzen für dieses Copy Center sind Title 80, Extended 800, Style 1000, Lyrics/Structure 5000 und optional My Taste intern 2000. Extended verwendet die Creator-Grenze von 800 auch bei einer höheren nativen Kapazität. Für die übrigen Felder hat ein im aktuellen Auftrag belegter nativer Feldvertrag Vorrang. Wenn ein selbst erstelltes Feld zu lang ist, komprimiere gezielt und zähle erneut. Bei unverändert übernommenem Nutzertext markiere eine Überschreitung und liefere eine Kürzung nur im Rahmen des Auftrags. Für Zählweise und Abnahme siehe [Prüfregeln](references/pruefregeln.md).

Die Ansicht kann aus bestätigten Daten oder einem klar gekennzeichneten Entwurf entstehen. Das Anzeigen oder Kopieren eines Feldes ist eine lokale Präsentationsaktion. Gib an, welche Host-Funktionen tatsächlich verfügbar waren, wenn die Darstellung darauf angewiesen ist.

© 2026 666SOUNDsDESIGn · FRAGGELPOWER666

## Native Ausführung
Die Darstellung und Copy-Aktionen benötigen weder Python noch lokalen HTML-Renderer. Exakte UTF-16-Zähler nur nach tatsächlicher Berechnung; fehlende Berechnung als offen kennzeichnen. Keine Provider-Ausführung aus einer Copy-Aktion.
