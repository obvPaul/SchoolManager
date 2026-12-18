Rahmen jeder angemeldeten Seite: Sprunglink, Kopfleiste, Hauptbereich und auf dem Handy die untere Leiste.

## Daten

- `topBar`: Props für `TopBar`, also Bereiche, Person und Schaltflächen.
- `tabBar`: Props für `TabBar`, dieselben Bereiche mit Icons. Erscheint nur unter 600 px.
- `children`: der Inhalt der Seite, beginnend mit `PageHeader`.

## Einsatz

- Für alle Seiten nach der Anmeldung. Die Anmeldeseite hat keinen Rahmen.

## Regeln

- Der Sprunglink „Zum Inhalt springen“ führt zu `main#main` und erscheint beim ersten Tabulator.
- Der Hauptbereich ist höchstens `content-max` breit und hält seitlich 3 % der Fensterbreite Abstand, mindestens 16 px. Unter 600 px bleibt unten Platz für die `TabBar`.
