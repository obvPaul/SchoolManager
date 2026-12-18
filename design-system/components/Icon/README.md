Pixel-Icon aus dem eigenen Satz, gezeichnet auf einem Raster von 11 × 11 Kästchen und eingefärbt in der Textfarbe.

## Daten

- `name`: einer der 33 Namen aus `ICON_NAMES`. Was jeder bedeutet, steht in `ICON_MEANINGS`.
- `size`: 22 (Standard), 33 oder 44. Nur diese Größen halten jedes Kästchen auf ganzen Pixeln.
- `label`: nur, wenn das Icon allein steht und etwas aussagt. Ohne `label` ist es dekorativ und für Screenreader ausgeblendet.

## Einsatz

- 22 px neben Text in Buttons, Zeilen, Hinweisen und Menüs, 33 px für das Logo auf der Anmeldeseite, 44 px in leeren Zuständen.
- Die Farbe kommt vom umgebenden Text (`currentColor`). Für ein leises Icon die Textfarbe des Elternelements auf `ink-2` setzen.

## Regeln

- Ein Icon bedeutet überall dasselbe: `check` steht für anwesend und gespeichert, `x` für abwesend und schließen, `alert` für Fehler und offene Aufgaben.
- Farbig sind nur `check` in `present` und `alert` in `accent`. Alle anderen Icons bleiben in der Textfarbe.
- Keine Emojis und keine Icons aus anderen Sätzen daneben. Fehlt ein Icon, wird es auf demselben Raster gezeichnet.
