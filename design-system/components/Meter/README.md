Gestapelter Balken für Anteile, etwa anwesend, abwesend und noch offen.

## Daten

- `label` und `value`: Beschriftung links und Wert rechts, etwa „Anwesenheit im Semester“ und „75 %“.
- `segments`: Einträge `{ tone, value, label }` mit `tone` `present`, `absent` oder `neutral`. `label` erscheint für Screenreader.
- `total`: Gesamtmenge. Was die Segmente nicht füllen, bleibt als leere Spur stehen, etwa Stunden, die noch folgen.
- `note`: eine Zeile darunter, etwa „18 anwesend, 6 abwesend, 10 Stunden folgen“.
- `slim`: schmaler Balken für Fortschritt in Karten.

## Einsatz

- Anwesenheit einer Person über das Semester, Fortschritt wie „SWP1 festgelegt, 3 von 12“.
- Viele Personen auf einmal: `AttendanceGrid`.

## Regeln

- Höchstens drei Segmente.
- Die Zahl im `value` nennt den Anteil, den die Überschrift meint.
- Die Spur bleibt sichtbar, auch auf `surface-sunken`.
