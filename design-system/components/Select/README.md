Native Auswahlliste im Stil der Textfelder.

## Daten

- `label`: Pflicht.
- `options`: Liste aus `{ value, label, disabled? }`.
- `placeholder`: erste, nicht wählbare Zeile, etwa „Semester wählen“.
- `hint`, `error`, `optional` und `size` wie bei `TextField`.
- Alle Attribute eines `select`, etwa `value` und `onChange`.

## Einsatz

- Ab fünf Optionen oder wenn die Liste wachsen kann: Semester, Fach, Gruppe aus vielen.
- Für zwei bis vier gleichrangige Optionen `SegmentedControl`.

## Regeln

- Die Liste bleibt nativ, damit das Handy seine eigene Auswahl öffnet.
- Optionen in einer nachvollziehbaren Reihenfolge: zeitlich, nach Nummer oder alphabetisch.
