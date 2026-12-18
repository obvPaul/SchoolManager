Aufklappmenü mit Einträgen, Trennlinien und auf Wunsch einem Kopf mit Avatar, Name und Rolle.

## Daten

- `items`: Einträge `{ label, icon?, href?, onSelect?, shortcut? }` und `'separator'` für Trennlinien.
- `header`: `{ name, detail?, photo? }` für das Kontomenü, etwa „Martina Koller“ mit „Lehrerin, SWP“.
- `label`: Beschriftung für Screenreader, Standard „Menü“.
- `onClose`: Escape und die Seite schließen das Menü darüber.
- `still`: ohne Einblenden, nur für Vorschauen.

## Einsatz

- Kontomenü am Avatar in `TopBar`, Menü „Weitere Aktionen“ an einem `IconButton` mit `more`.
- Die Seite positioniert das Menü am Auslöser und setzt `--origin` auf die Ecke, aus der es aufgeht. Standard ist oben rechts.

## Regeln

- Abmelden steht zuletzt, durch eine Trennlinie abgesetzt.
- Höchstens sieben Einträge. Mehr gehören auf eine eigene Seite.
- Pfeiltasten, Pos1 und Ende bewegen den Fokus. Nach dem Schließen setzt die Seite den Fokus zurück auf den Auslöser.
