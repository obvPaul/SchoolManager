Die Hauptansicht für Lehrkräfte: eine Stunde, alle Personen der Gruppe, je ein Umschalter. Gespeichert wird bei jeder Änderung.

## Daten

- `title` und `meta`: Gruppe und Stunde, etwa „SWP2, 4. Stunde“, darunter „Fr 4. Dez · 10:45–11:35 · EDV 3“.
- `students`: Personen `{ id, name, meta?, photo? }`. `meta` ist eine Zeile wie „2 Fehlstunden im Semester“.
- `value`: Stand je Person als `{ [id]: 'present' | 'absent' | null }`. Fehlende Einträge gelten als offen.
- `onChange(id, value)`: speichert den einen Eintrag. Optimistisch übernehmen und bei einem Fehler zurücksetzen.
- `onMarkAllPresent`: setzt alle offenen Einträge auf anwesend. Ohne diese Prop fehlt der Button.
- `status` und `savedAt`: `saving` zeigt „Speichert“, `saved` zeigt „Gespeichert um 10:52“.
- `compact`: Umschalter nur mit Icons, für schmale Spalten und das Handy.

## Einsatz

- Auf der Seite „Heute“ unter `LessonStrip`, für die gewählte Stunde.
- Die Zahl oben rechts zählt die Anwesenden, darunter „Von 12 anwesend, 2 offen“. Sie pulsiert einmal, wenn sie sich ändert.

## Regeln

- Reihenfolge der Personen wie im Klassenbuch, nach Nachnamen oder fest nach Sitzplan. Nie nach Status sortieren, sonst springen Zeilen beim Erfassen.
- Abwesende Zeilen färben sich in `absent-soft`. Weitere Hervorhebungen braucht es nicht.
- Kein Speichern-Button und kein Bestätigungsdialog beim Erfassen.
