Navigation am unteren Rand auf dem Handy, mit drei bis fünf Bereichen samt Icon. Ab 601 px ist sie ausgeblendet.

## Daten

- `items`: dieselben Bereiche wie in `TopBar`, jeder mit `icon`, etwa `home` für „Übersicht“, `calendar` für „Anwesenheit“, `grade` für „Noten“.
- `inline`: im Seitenfluss statt fest am unteren Rand, nur für Vorschauen.

## Einsatz

- Über `AppShell` mit `tabBar`.

## Regeln

- Jeder Bereich hat Icon und Text. Nur Icons reichen nicht.
- Der Rand berücksichtigt die sichere Zone des Geräts. Inhalte darüber brauchen unten genug Abstand.
