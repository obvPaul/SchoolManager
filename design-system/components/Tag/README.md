Kurzes Etikett für einen Zustand oder eine Kategorie. Der Text bleibt in Tintenfarbe, die Farbe liegt nur in der Fläche.

## Daten

- `children`: ein bis zwei Wörter, immer mit einem Großbuchstaben am Anfang, bei Zuständen wie bei Namen: „Anwesend“, „Offen“, „SWP1“, „Vorschlag“.
- `tone`: `outline` für Kategorien wie Gruppe oder Raum, `neutral` für Zustände ohne Wertung („Offen“), `present` und `absent` für Anwesenheit, `accent` für die laufende Stunde („Jetzt“) und den Notenvorschlag, `solid` für Festgelegtes.
- `size`: `md` (Standard) oder `sm` in Zeilen und Karten.
- `pressed`: macht den Tag zu einem Filter-Schalter mit `aria-pressed`. Gedrückt erscheint er als `solid`.

## Einsatz

- Status rechts in Zeilen und Tabellen, Kategorie neben Titeln, Filter über Listen.
- Für einen Satz mit Kontext `Notice`, für eine Zahl `StatGroup`.

## Regeln

- Kein Punkt und kein Icon vor dem Text.
- Kein farbiger Text. Nur `solid` hat helle Schrift auf `primary`.
- Höchstens ein `accent`-Tag pro Ansicht.
