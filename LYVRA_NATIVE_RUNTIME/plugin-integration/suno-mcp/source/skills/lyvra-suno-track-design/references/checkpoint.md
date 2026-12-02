# Track-Checkpoint

Der LiveCircle verwaltet die Arbeitslinie, Track Design den gemeinsamen musikalischen und visuellen Stand. Die Geräte-Sub-LiveCircles speichern ausschließlich ihre Fassungen und UI-Belege zu einer Track-Revision. Vor einer strukturellen Änderung kopiere den bisherigen Stand als Rückkehrpunkt. Leite nach der Prüfung die Fortsetzung vom letzten belegten Schritt ab. Bei Reparatur oder Wechsel des Geräts bleiben frühere Fassungen als Evidenz erkennbar.

## JSON-Form

- `schema`: `lyvra-suno-track-checkpoint-v1`
- `project_id`, `track_id`, `source_ref`: eindeutige Projekt- und Track-Bindung sowie Quellrevision.
- `revision`: positive Ganzzahl der gemeinsamen Track-Fassung.
- `mode`: `SOURCE` oder `DISCOVERY`.
- `track`: Texte unter `input_anchor`, `meaning`, `music`, `ending`. In `music` stehen Akteure, Rollen, Motor, Klangbeziehungen und Arrangement. Bei unvollständigen Entwürfen kennzeichne offene Angaben.
- `visual`: Texte unter `intent`, `diagram`. Bildreferenzen, Farbbedeutung und Host-Lücken können ergänzt werden.
- `evidence`: Liste von Objekten mit `source`, `observation` und dem zum Fall gehörenden Geräte-/Renderkontext, erwarteter Wirkung, Alternativerklärung, Gegenbeleg und Status.
- `last_step`: letzter belegter Arbeitsschritt. `next_step`: nächster konkreter Arbeitsauftrag als Text. `active_route` gibt die zuletzt ausgewählte Route an.
- `devices`: Objekt nach Routen-ID. Pro Geräteeintrag `track_revision` und `fields` mit tatsächlichen Payloads. Erlaubte Basisschlüssel sind `Title`, `Extended`, `Style`, `Lyrics`. Für `MyTaste` und `Main` sind je ein Textbeleg in `field_evidence` und für `Main` zusätzlich ein positives `main_limit` erforderlich. Optionale Felder und ihre Belege können für eine noch offene Gerätefassung fehlen.

- Optionales Objekt `navigation` mit `current_view` und `previous_view`. Werte nur aus der [visuellen Führung](../../lyvra-suno-visual-guide/SKILL.md) nach geprüfter Track-Bindung verwenden. Ohne gültige Ansicht beginnt die Wiederaufnahme in der Übersicht.

## Prüfung

Die Prüfung erfolgt GPT-nativ anhand der gelieferten JSON-Daten und des nativen Capability-Vertrags. Keine lokale Runtime erforderlich. Prüfe Schema, nichtleere Identitätsfelder, positive ganzzahlige Revision, SOURCE/DISCOVERY, erforderliche Track-/Visual-Texte und Listen/Objekte vor jeder Ableitung. Akzeptiere nur PC_BROWSER, IPHONE_CUSTOM_NO_MAIN, IPHONE_CUSTOM_WITH_MAIN, IPHONE_OTHER. Geräte-Revision älter: STALE_DEVICE; neuer: CONFLICT_QUARANTINE; fehlend: MISSING_DEVICE. Ungültige andere Gerätefassungen sichtbar als INVALID_DEVICE erhalten. Basispayloads nichtleer; unbekannte Feldnamen ablehnen. Title 80, Extended 800, Style 1000, Lyrics 5000 UTF-16-Codeeinheiten. MyTaste nur PC_BROWSER/IPHONE_OTHER mit UI-Beleg, maximal 2000; Main nur IPHONE_CUSTOM_WITH_MAIN mit UI-Beleg und positivem ganzzahligem Limit. Ohne Main dort MAIN_PENDING. Überlanges Extended als EXTENDED_OVER_BUDGET behalten; andere ungültige ausgewählte Felder sperren. Zähler tatsächlich berechnen oder offen lassen; ohne belegte Zähler kein FIELDS_VALIDATED und kein aktiver Copy-Status. Kein Überschreiben des Inputs, keine Provider-Aktion. Prüfe alle Entscheidungs-IDs auf Eindeutigkeit und Evidenzverknüpfungen auf vollständigen Kontext. Unbekannte Navigation fällt auf Übersicht zurück. Bei fehlender unabhängiger Current-Quelle READBACK_PENDING ausweisen. Die historische CLI bleibt ausschließlich Recovery-Evidenz.

Ein generierter Handoff enthält Quellen- und Projektbindung, aber keine Zugangsdaten. Anzeige im Chat, Dateiablage, Readback und Wiederaufnahme im frischen Host erhalten jeweils ihren tatsächlichen Status.

## Entscheidungen, Evidenz und Rückkehrpunkt

Die bestehende v1-Form bleibt lesbar. Für neue vollständige Entwürfe erfasse unter `decisions` die tragenden Beziehungen als Liste. Jeder Eintrag enthält eindeutiges `id`, `input_anchor`, `decision`, `expected_effect` und `reuse_boundary`. Der Input-Anker verweist auf eine konkrete Aussage, ein Motiv oder einen Seed. Die Entscheidung nennt Klanghandlung und Folge im Arrangement. Die Wiederverwendungsgrenze beschreibt, wann dieselbe Beziehung für einen anderen Track sinnvoll sein kann.

Verknüpfe einen Evidenzeintrag über `decision_id` mit der Entscheidung. Ergänze `kind` aus PLAN, UI_READBACK, CREATOR_LISTENING, DIRECT_AUDIO oder HYPOTHESIS sowie `renderer_context`, `expected_effect`, `alternative`, `counterevidence` und `next_check`. Unbekannte Gegenbelege ausdrücklich als offen formulieren. Die technische Prüfung prüft die Form und Verknüpfung. Musikalische Tragfähigkeit, tatsächliches Hören und Gültigkeit einer Erklärung benötigen den jeweiligen Beleg. `evidence_context_gaps` enthält nullbasierte Indizes lückenhafter Einträge. Behalte solche Einträge als Provenienz und lass ihre Lernwirkung offen.

Mit einem unabhängig gelesenen, exakt 40-stelligen hexadezimalen Git-Commit vergleicht die native Prüfung die Checkpoint-Referenz mit dem zuvor unabhängig gelesenen produktiven Commit. `MATCHED_SUPPLIED_REF` belegt die Übereinstimmung mit dieser Eingabe. Fehlt sie oder weicht sie ab, bleibt der Quellenbezug `READBACK_PENDING`. Ein neuerer Commit führt zu einem gezielten Abgleich betroffener Entscheidungen. Mit einem unabhängig bekannten Current-Checkpoint vergleicht die native Prüfung einen vorhandenen Track-Stand. Ein älterer Handoff oder ein abweichender gemeinsamer Stand derselben Revision führt zu `CONFLICT_QUARANTINE`. Die native Prüfung gibt den strukturierten Befund aus und führt keinen Merge durch. Gleiche Geräteänderungen und Evidenz bei konkurrierenden Handoffs anhand ihrer Herkunft ab.

`route_status` bleibt FIELDS_VALIDATED oder DRAFT_PENDING. `route_reason` unterscheidet fehlende Gerätefassung, veraltete Gerätefassung und ausstehendes Main. `device_statuses` zeigt die beleghaft gespeicherten Fassungen. Bei `STALE_DEVICE` bleiben alte Payloads im Checkpoint und erhalten keinen aktiven Copy-Status. Leite die neue Gerätefassung aus dem aktuellen gemeinsamen Track ab und prüfe sie erneut. Bei `MAIN_PENDING` ergänze Main erst aus belegter UI und bestätigtem Limit. Bei `EXTENDED_OVER_BUDGET` bleiben der ursprüngliche Text und die tatsächlichen Zähler im Handoff. Der Status ist DRAFT_PENDING. Erst eine geprüfte Fassung mit höchstens 800 UTF-16-Einheiten erhält FIELDS_VALIDATED. Bei anderen fehlerhaften Feldern in der gewählten Route nennt die native Prüfung die Ursache und sperrt die betroffene Ausgabe. Führe die semantische Überarbeitung am Entwurf durch und zähle erneut.
