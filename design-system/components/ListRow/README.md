Zeile einer Liste mit Titel, Metazeile und optionalen Elementen links und rechts. `List` umschließt die Zeilen.

## Daten

- `title` und `meta`: der Name oder Gegenstand und eine Zeile Kontext, etwa „6 Fehlstunden, zuletzt Fr 27. Nov“.
- `leading`: links ein `Avatar` oder ein `Icon`.
- `trailing`: rechts eine Zahl, ein `Tag` oder ein Bedienelement wie `AttendanceToggle`.
- `href` oder `onClick`: macht die ganze Zeile klickbar und zeigt rechts `chevron-right`.
- `tone`: `absent` färbt die Zeile in `absent-soft`, für abwesende Personen.
- `inset`: ohne seitlichen Innenabstand, wenn die Liste in einer Karte mit Abstand sitzt.

## Einsatz

- Personen, Stunden und Tests in Karten, mit `Card` und `flush`, damit die Trennlinien bis an den Rand laufen.
- Mehrere Werte pro Person in Spalten: `DataTable`.

## Regeln

- Eine Zeile ist entweder ein Link oder trägt Bedienelemente, nie beides.
- Zahlen rechts stehen in Tabellenziffern und rechtsbündig.
- Die Metazeile bleibt eine Zeile, längere Texte gehören in die Detailansicht.
