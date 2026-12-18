Was eine Ansicht zeigt, bevor es Inhalt gibt: was fehlt und was als Nächstes zu tun ist.

## Daten

- `icon`: Standard `calendar`, sonst das Icon des fehlenden Inhalts in 44 px.
- `title`: der Zustand als großer Titel, etwa „Heute kein Unterricht“.
- `text`: ein bis zwei Sätze mit dem konkreten Grund und dem nächsten Termin.
- `action`: ein `secondary`-Button für den nächsten Schritt, etwa „Zum Montag“.

## Einsatz

- Tage ohne Stunden, Gruppen ohne erfasste Stunden, Suchen ohne Treffer.
- Beim Laden `Skeleton`, bei Fehlern ein `Notice` mit `attention`.

## Regeln

- Der Text nennt den Fall, nicht nur das Fehlen: „Für Samstag, 5. Dezember sind keine Stunden eingetragen“, nicht „Keine Daten“.
- Höchstens eine Aktion.
