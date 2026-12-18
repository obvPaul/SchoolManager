Auswahl aus zwei bis vier gleichrangigen Optionen in einer gemeinsamen Spur.

## Daten

- `options`: zwei bis vier Einträge `{ value, label, icon? }`.
- `value` und `onChange(value)`: gesteuert.
- `label`: Pflicht für Screenreader, etwa „Gruppe“ oder „Ansicht“.
- `block`: die Segmente teilen sich die volle Breite.

## Einsatz

- Zwischen Gruppen (SWP1, SWP2), zwischen Ansichten (Raster, Liste) oder zwischen Hell, Dunkel und System wechseln.
- Mehr als vier Optionen: `Select`. Verschiedene Bereiche derselben Sache: `Tabs`.

## Regeln

- Ein oder zwei Wörter je Segment.
- Icons nur, wenn jede Option eines hat.
- Die Gruppe ist ein Tab-Stopp. Pfeiltasten, Pos1 und Ende wechseln die Auswahl.
