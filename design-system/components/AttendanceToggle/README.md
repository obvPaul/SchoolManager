Anwesend oder abwesend für eine Person in einer Stunde. Anwesend bleibt leise, abwesend bekommt eine Fläche in `absent-strong`, weil Abwesenheiten zählen.

## Daten

- `student`: Name der Person. Daraus entsteht die Beschriftung „Anwesenheit Lena Bauer“ für Screenreader.
- `value`: `present`, `absent` oder `null` für noch nicht erfasst.
- `onChange(value)`: speichert sofort. Es gibt keinen Speichern-Button.
- `compact`: nur Häkchen und Kreuz, für schmale Listen und das Handy. Die Texte bleiben für Screenreader erhalten.
- `disabled`: für vergangene Stunden, die nicht mehr geändert werden dürfen.

## Einsatz

- In jeder Zeile von `AttendanceList`, rechts neben Name und Metazeile.
- Zum Korrigieren einzelner Stunden im Semester `AttendanceGrid` mit `onCellClick`.

## Regeln

- Ein offener Eintrag zeigt beide Optionen leise. Nichts ist vorausgewählt.
- Die Gruppe ist ein Tab-Stopp. Pfeiltasten wechseln zwischen Anwesend und Abwesend und wählen dabei aus.
- Text und Icon bleiben immer sichtbar oder vorgelesen, damit der Zustand nicht an der Farbe hängt.
