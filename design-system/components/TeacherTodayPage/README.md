Startseite für Lehrkräfte: die Stunden des Tages, die Anwesenheit der gewählten Stunde und was noch offen ist.

## Aufbau

- `AppShell` mit „Heute“ als aktuellem Bereich.
- `PageHeader` mit dem Datum als Titel („Freitag, 4. Dezember“), der Metazeile „KW 49 · 4 Stunden in der 5aWI, 2 davon erfasst“ und `PeriodNav` für Tage.
- `LessonStrip` mit allen Stunden des Tages.
- Links, zwei Drittel breit: `AttendanceList` der gewählten Stunde.
- Rechts: `Notice` mit `attention` für nicht erfasste Stunden der letzten Tage, `Card` „Häufig abwesend“ mit `ListRow`, `Card` in `sunken` „Notenschluss in 8 Wochen“ mit `Meter` je Gruppe und dem Button „Notenvorschläge prüfen“.

## Daten

- Stundenplan der Lehrkraft für den Tag, Personen der gewählten Gruppe mit ihren Fehlstunden, der erfasste Stand je Stunde, offene Stunden der letzten Tage und der Anteil festgelegter Noten je Gruppe.

## Regeln

- Beim Öffnen ist die laufende Stunde gewählt, sonst die nächste offene.
- Unter 900 px rutscht die rechte Spalte unter die Liste. Der Hinweis auf offene Stunden wandert über die Liste.
