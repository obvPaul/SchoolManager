Das Logo von SchoolManager: neun Kästchen in `accent`, das letzte nur als Rahmen, daneben der Name in Geist Medium.

## Daten

- `size`: `md` (Standard, Zeichen 22 px) für Kopfleisten, `lg` (33 px) für die Anmeldeseite.
- `href`: macht das Logo zum Link, meist auf die Startseite. In der Kopfleiste setzt `TopBar` ihn über `logoHref`.
- `markOnly`: zeigt nur das Zeichen. Der Name bleibt für Screenreader erhalten.
- `inverse`: Papierfarbe für Flächen in `palette-violet`.

## Einsatz

- In der Kopfleiste über `TopBar` und groß auf der Anmeldeseite. Im Seiteninhalt kein zweites Mal.
- Außerhalb von React die SVG-Dateien aus der Gruppe Logo verwenden.

## Regeln

- Zeichen und Name nicht trennen, außer mit `markOnly`.
- Nicht umfärben, nicht drehen, das letzte Kästchen nicht füllen, keinen Schatten anbringen.
- Auf Violett immer `inverse`.
