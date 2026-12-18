Semesterübersicht: eine Zeile je Person, ein Kästchen je Stunde, rechts der Anteil anwesend.

## Daten

- `students`: `{ id, name }` in Klassenbuchreihenfolge.
- `weeks`: Wochen `{ id, label, heading?, lessons }`. `heading` steht über der ersten Woche eines Monats („Sep“, „Jän“), `lessons` sind die Stunden `{ id, label }` mit einem Text wie „Fr 4. Dez, 2. Stunde“ für Tooltip und Screenreader.
- `marks`: `marks[studentId][lessonId]` mit `present` oder `absent`. Fehlt ein Eintrag, ist die Stunde offen.
- `currentLessonId`: rahmt die aktuelle Stunde in `accent`.
- `onCellClick(studentId, lessonId)`: macht die Kästchen zu Buttons, etwa zum Korrigieren.
- `size`: `sm` (12 px), `md` (16 px, Standard), `lg` (20 px) je Kästchen.
- `lowBelow`: Anteile darunter werden in der Prozentspalte betont, Standard 85.
- `rowHeader`, `currentLabel`, `legend`: Kopf der ersten Spalte, Legendentext für `currentLessonId` und ob die Legende erscheint. Für Schüler etwa `rowHeader="Gruppe"` und `currentLabel="Nächste Stunde"`.

## Einsatz

- Gruppenseite für Lehrkräfte in einer `Card`, Schülerseite mit `size="lg"` für die eigene Zeile.
- Wochen mit zwei Stunden stehen als Paar, zwischen Wochen ist mehr Abstand.
- Auf dem Handy eine `Meter`-Zusammenfassung statt des ganzen Rasters.

## Regeln

- Anwesend ist `present`, abwesend `absent`, offen ein Rahmen in `line-strong`. Keine weiteren Farben im Raster.
- Ferien und freie Tage fallen weg und lassen keine leeren Spalten.
- Screenreader erhalten je Person eine Zusammenfassung wie „23 von 24 erfassten Stunden anwesend“. Die Kästchen selbst sind ohne `onCellClick` ausgeblendet.
