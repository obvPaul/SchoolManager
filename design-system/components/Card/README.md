Fläche für eine zusammengehörige Einheit, mit Kopf, Inhalt und Fußzeile.

## Daten

- `title` und `meta`: Titel und eine Zeile darunter, etwa Datum, Gruppe oder Stunde.
- `aside`: rechts im Kopf eine Zahl, ein Tag oder eine kleine Aktion.
- `footer`: Fußzeile mit Trennlinie, meist ein Satz links und ein `ghost`- oder `secondary`-Button rechts.
- `serifTitle`: großer Titel (24 px, Geist Medium) für die Hauptkarte einer Seite. Der Name stammt noch aus der Zeit mit Serifenschrift.
- `variant`: `surface` (Standard, mit Rahmen) oder `sunken` für Nebeninformationen ohne Rahmen.
- `flush`: ohne Innenabstand, wenn Listen oder Tabellen bis an den Rand laufen.
- `as` und `headingLevel`: Element und Überschriftenebene passend zur Seite, Standard `section` und `h2`.

## Einsatz

- Eine Karte pro Thema: die erfasste Stunde, die Liste „Häufig abwesend“, den Notenschluss.
- Hauptkarten nutzen `serifTitle`, Nebenkarten den normalen Titel (17 px).

## Regeln

- Keine Karte in der Karte. Unterteilen mit `List` oder Trennlinien.
- Kein farbiger Rand, keine farbige Fläche. Hervorgehobene Inhalte zeigt ein `Notice` oder ein `Tag`.
- Karten auf `bg` haben `space-6` Abstand zueinander.
