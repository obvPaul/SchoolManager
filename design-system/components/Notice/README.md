Hinweis im Seitenfluss, der stehen bleibt, bis sich der Grund erledigt hat.

## Daten

- `tone`: `neutral` für Informationen, `attention` (violett) für etwas, das eine Handlung braucht, `present` (blau) für eine Bestätigung.
- `title`: kurzer Titel ohne Punkt, etwa „Noch nicht erfasst“.
- `children`: der konkrete Fall in einer Zeile, etwa „Fr 27. Nov, 5. Stunde, 5aWI SWP2“.
- `icon`: Standard ist `info`, `alert` oder `check` je nach `tone`.
- `action`: rechts eine kleine Aktion, meist ein `ghost`-Button wie „Erfassen“.

## Einsatz

- Offene Aufgaben oben auf einer Seite, Erklärungen über Tabellen, Bestätigungen, die bleiben sollen.
- Rückmeldungen auf eine Aktion, die wieder verschwinden: `Toast`.

## Regeln

- Höchstens ein `attention`-Hinweis pro Ansicht.
- Der Text bleibt `ink`, die Farbe liegt in der Fläche und im Icon.
- Ein Satz ohne Schlusspunkt, mehrere Sätze mit Punkten.
