Kopfleiste jeder angemeldeten Seite: Logo links, Navigation als Pille in der Mitte, Konto rechts.

## Daten

- `items`: höchstens fünf Bereiche `{ label, href?, onClick?, current? }`. `current` markiert die aktuelle Seite.
- `user`: `{ name, detail?, photo? }` für den Avatar rechts.
- `onUserClick`: öffnet das Kontomenü (`Menu` mit `header`).
- `end`: weitere Schaltflächen vor dem Avatar, meist `ThemeToggle`.
- `logoHref`: Ziel des Logos, Standard `/`.

## Einsatz

- Über `AppShell`, nicht einzeln in Seiten.
- Unter 600 px übernimmt `TabBar` die Bereiche, die Kopfleiste zeigt dann nur Logo und Konto.

## Regeln

- Bereiche sind Orte, keine Aktionen: „Heute“, „Gruppen“, „Noten“.
- Die Leiste bleibt beim Scrollen oben stehen. Keine zweite Leiste darunter.
