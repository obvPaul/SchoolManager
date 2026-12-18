Schaltfläche nur mit Icon, mit Beschriftung für Screenreader und Tooltip.

## Daten

- `icon`: Name aus dem Icon-Satz.
- `label`: Pflicht. Wird zu `aria-label` und `title`, etwa „Vorige Woche“ oder „Weitere Aktionen“.
- `size`: `sm` (32 px sichtbar, 44 px Trefferfläche) oder `md` (40 px, Standard).
- `variant`: `ghost` (Standard) in Leisten und Zeilen, `outline` für freistehende Schalter wie die Zeitraum-Navigation.
- Alle Attribute eines `button`.

## Einsatz

- Für Aktionen mit eindeutigem Icon: blättern, schließen, suchen, weitere Aktionen.
- Ist die Aktion wichtig und kommt nur einmal vor, besser `Button` mit Text.

## Regeln

- Das `label` beschreibt die Aktion, nicht das Bild: „Vorige Woche“, nicht „Pfeil nach links“.
- Nebeneinander mindestens `space-2` Abstand, damit die Trefferflächen sich nicht überlappen.
