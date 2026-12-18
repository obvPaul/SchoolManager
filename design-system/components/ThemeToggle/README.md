Schalter zwischen hellem und dunklem Modus. Das Icon zeigt das Ziel des Wechsels: der Mond im hellen, die Sonne im dunklen Modus.

## Daten

- Ohne Props liest der Schalter `data-theme` am html-Element, schaltet mit `applyTheme` um und folgt Änderungen von außen.
- `theme` und `onChange(theme)`: gesteuert, wenn die Seite die Wahl selbst verwaltet.
- Weitere Props wie bei `IconButton`, etwa `size` und `variant`. Die Beschriftung („Zu Dunkel wechseln“, „Zu Hell wechseln“) setzt der Schalter selbst.

## Einsatz

- Rechts in der Kopfleiste über `TopBar` mit `end`, auf der Anmeldeseite in der Fußzeile.
- Im Kontomenü als Eintrag mit demselben Text.

## Regeln

- Den Modus nur über `applyTheme` wechseln. Es schaltet Übergänge während des Wechsels ab, damit keine Farbe nachzieht.
- Die Wahl der Person speichert die Seite, etwa im Profil, und setzt sie beim nächsten Laden vor dem ersten Zeichnen. Ohne gespeicherte Wahl gilt `prefers-color-scheme`.
