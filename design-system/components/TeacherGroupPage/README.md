Gruppenseite für Lehrkräfte: Kennzahlen, das Semester als Raster und die Notenvorschläge aller Personen.

## Aufbau

- `PageHeader` mit der Gruppe als Titel („5aWI SWP1“), der Metazeile „12 Personen · Wintersemester 2026/27 · freitags 1. und 2. Stunde, EDV 3“ und rechts `SegmentedControl` für SWP1 und SWP2 sowie dem Button „Exportieren“ mit `download`.
- `StatGroup` mit Anwesend, Fehlstunden, erfassten Stunden und festgelegten Noten.
- `Card` „Anwesenheit“ mit `serifTitle`, darin `AttendanceGrid` und rechts im Kopf der Filter-`Tag` „Nur unter 85 %“.
- `Card` „Notenvorschläge“ mit `flush` und `serifTitle`, darin `DataTable` mit Name und Avatar, Anwesend, Tests Ø, Mitarbeit Ø, Vorschlag, Note und einer Spalte zum Öffnen.

## Daten

- Personen der Gruppe, alle Stunden des Semesters mit ihren Einträgen, Durchschnitte aus Tests und Mitarbeit, Vorschläge und festgelegte Noten.

## Regeln

- Anteile unter 85 % sind betont, sonst gibt es keine Hervorhebung.
- „Exportieren“ lädt die Tabelle als CSV. Das Raster ist nur Ansicht.
- Eine Zeile der Tabelle öffnet die Notenprüfung dieser Person.
