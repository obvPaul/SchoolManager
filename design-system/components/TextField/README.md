Einzeiliges Eingabefeld mit sichtbarer Beschriftung, Hilfetext und Fehlermeldung.

## Daten

- `label`: Pflicht, steht über dem Feld.
- `hint`: ein Satz unter dem Feld, etwa „Sichtbar für Lehrer der Gruppe“.
- `error`: ersetzt den Hinweis, färbt den Rahmen in `error`, setzt `aria-invalid` und schüttelt das Feld einmal.
- `optional`: zeigt „optional“ neben der Beschriftung. Pflichtfelder bleiben unmarkiert.
- `icon`: Icon links im Feld, meist `search`.
- `size`: `md` (40 px, Standard) oder `lg` (48 px, für das Handy).
- Alle Attribute eines `input`, etwa `value`, `onChange`, `type` und `inputMode`. Ein `ref` zeigt auf das Eingabefeld.

## Einsatz

- Für freie Eingaben: Suche nach Personen, Grund einer Abwesenheit, Gewichtungen.
- Für eine feste Auswahl `Select` oder `SegmentedControl`.

## Regeln

- Fehler erst beim Verlassen des Feldes oder beim Absenden zeigen, nicht bei jedem Tastendruck.
- Die Meldung sagt, was gilt: „Höchstens 100 Prozent“, nicht „Ungültige Eingabe“.
- Ein Platzhalter ist ein Beispiel („Name eingeben“) und ersetzt nie die Beschriftung.
