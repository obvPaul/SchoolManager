Reiter für Ansichten derselben Sache, etwa Anwesenheit, Notenvorschläge und Tests einer Gruppe.

## Daten

- `items`: Einträge `{ id, label, count?, controls? }`. `count` steht leise hinter dem Text, `controls` nennt die id des gezeigten Bereichs.
- `value` und `onChange(id)`: gesteuert.
- `label`: Beschriftung der Reiterleiste für Screenreader.

## Einsatz

- Wenn mehrere Bereiche denselben Gegenstand zeigen und nicht gleichzeitig gebraucht werden.
- Eine Auswahl, die Daten filtert oder umschaltet: `SegmentedControl`.

## Regeln

- Den gezeigten Bereich mit `role="tabpanel"`, der id aus `controls` und `aria-labelledby="tab-<id>"` auszeichnen. Jeder Reiter trägt die id `tab-<id>`.
- Zahlen nur, wenn sie Offenes zählen, etwa „Notenvorschläge 9“.
- Höchstens fünf Reiter, kurze Namen ohne Icons.
