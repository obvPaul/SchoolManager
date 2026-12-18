Die Noten 1 bis 5 als Kästchen. Sie zeigt Vorschlag und festgelegte Note nebeneinander.

## Daten

- `suggested`: der Vorschlag, als gefülltes Kästchen in `accent`.
- `value`: die festgelegte Note, als Kästchen in `primary`. Weicht sie ab, bleibt der Vorschlag als Rahmen in `accent` sichtbar.
- `onChange(grade)`: macht die Skala zu einer wählbaren Gruppe mit Pfeiltasten.
- `label`: Beschriftung für Screenreader, Standard „Note“.

## Einsatz

- Innerhalb von `GradeSuggestion` und in kompakten Ansichten, wo nur die Lage einer Note zählt.

## Regeln

- Immer alle fünf Noten zeigen, in der Reihenfolge 1 bis 5.
- Farben bedeuten fest: `accent` ist der Vorschlag, `primary` die Entscheidung der Lehrkraft.
