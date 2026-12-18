Die Stunden eines Tages nebeneinander. Die laufende Stunde trägt „Jetzt“, erfasste Stunden ein Häkchen.

## Daten

- `lessons`: Stunden `{ id, period, time, title?, room?, recorded?, now? }`. Ohne `title` ist die Stunde frei und zeigt „Frei“.
- `selectedId` und `onSelect(id)`: die gewählte Stunde, deren Liste darunter steht.
- `label`: Beschriftung der Leiste für Screenreader.

## Einsatz

- Oben auf der Seite „Heute“, über `AttendanceList`.
- Beim Öffnen ist die laufende Stunde gewählt, sonst die nächste offene.

## Regeln

- Freie Stunden bleiben stehen, damit die Zählung der Stunden stimmt. Sie sind nicht wählbar.
- Passen nicht alle Stunden in die Breite, scrollt die Leiste waagrecht und rastet an jeder Stunde ein.
- Die gewählte Stunde hat die Fläche von `primary`, die laufende einen Rahmen in `accent`.
