Platzhalter beim Laden, der die Form des Inhalts vorwegnimmt, damit nichts springt.

## Daten

- `shape`: `text` (Standard) für Zeilen, `rect` für Flächen wie Buttons und Bilder, `circle` für Avatare.
- `width` und `height`: Maße in px oder als CSS-Wert.

## Einsatz

- Erst nach etwa 300 ms Ladezeit zeigen, sonst blitzt er nur auf.
- In der Form des echten Inhalts: eine Karte mit Kopf, drei Zeilen mit Avatar und Umschalter.

## Regeln

- Gleiche Höhe wie der echte Inhalt, damit beim Wechsel nichts verrutscht.
- Kein Schimmer-Verlauf. Der Platzhalter atmet langsam in der Deckkraft und steht bei reduzierter Bewegung still.
