Kennzahlen in verbundenen Zellen, jede mit Beschriftung, Zahl und einer Zeile Vergleich.

## Daten

- `items`: Einträge `{ label, value, unit?, note? }`. `unit` steht klein hinter der Zahl („%“, „von 34“), `note` darunter („268 von 288 Stunden“).
- `columns`: Spalten ab 700 px Breite. Standard ist die Anzahl der Einträge, darunter zwei Spalten.

## Einsatz

- Oben auf einer Seite, zwei bis vier Zahlen, die den Stand zusammenfassen: Anwesenheit, Fehlstunden, erfasste Stunden, offene Noten.
- Eine einzelne Zahl mit Verlauf über das Semester: `Meter`.

## Regeln

- Jede Zahl braucht eine Beschriftung und eine Bezugsgröße: „24 von 34“, nicht „24“.
- Keine Icons, Mini-Diagramme oder Pfeile in den Zellen.
- Zahlen in `t-figure` mit Tabellenziffern. Die Komponente setzt das.
