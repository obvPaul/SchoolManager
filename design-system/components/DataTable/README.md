Tabelle für mehrere Werte pro Person, etwa die Notenvorschläge einer Gruppe.

## Daten

- `columns`: Spalten `{ key, header, cell?, numeric?, tight?, sortable?, label? }`. `cell(row)` liefert den Inhalt, sonst steht `row[key]` da. `numeric` setzt die Spalte rechtsbündig in Tabellenziffern.
- `rows` und `rowKey(row)`: die Daten und ein eindeutiger Schlüssel je Zeile.
- `caption`: Beschreibung für Screenreader, wird nicht angezeigt.
- `sort` und `onSort(key)`: gesteuerte Sortierung. Sortierbare Köpfe werden zu Buttons und zeigen die Richtung.
- `stack`: unter 600 px wird jede Zeile ein Block mit Beschriftungen aus `label` oder `header`.

## Einsatz

- Listen mit drei oder mehr Werten pro Eintrag. Für einen Wert pro Person `ListRow`.
- Zum Öffnen einer Person ganz rechts eine schmale Spalte (`tight`) mit `IconButton` `chevron-right`.

## Regeln

- Zahlen immer `numeric`, Texte links.
- Noten stehen in `<span className="sm-table__grade">` und damit groß in Geist Medium. Eine offene Note zeigt ein `Tag` mit `tone="neutral"` und dem Text „Offen“.
- In einer `Card` mit `flush`, damit die Linien bis an den Rand laufen.
