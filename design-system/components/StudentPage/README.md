Übersicht für Schüler am Desktop: die eigene Anwesenheit über das Semester und der aktuelle Notenvorschlag.

## Aufbau

- `AppShell` mit den Bereichen Übersicht, Anwesenheit und Noten.
- `PageHeader` mit dem Semester als Titel („Wintersemester 2026/27“).
- `StatGroup` mit Anwesend, Fehlstunden und Tests.
- `Card` „Anwesenheit“ über die volle Breite mit `AttendanceGrid` in `lg`, `rowHeader="Gruppe"` und `currentLabel="Nächste Stunde"`.
- Darunter `GradeSuggestion` ohne Aktionen und eine `Card` „Fehlstunden“ mit einer `ListRow` je Fehlstunde.

## Daten

- Nur die eigenen Einträge: Stunden des Semesters, Fehlstunden mit der Lehrkraft, die sie eingetragen hat, Vorschlag und Grundlage.

## Regeln

- Schüler sehen nie Daten anderer Personen, auch keine Durchschnitte der Gruppe.
- Der Vorschlag nennt, wer die Note bis wann festlegt: „Noch keine Note. Martina Koller legt sie bis 29. Jänner fest.“
