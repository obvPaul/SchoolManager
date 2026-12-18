Kurze Rückmeldung nach einer Aktion, mit höchstens einer Aktion wie „Rückgängig“. `ToastRegion` hält die Position unten in der Mitte und liest Änderungen höflich vor.

## Daten

- `children`: was passiert ist, in einem Satz ohne Punkt, etwa „Noah Reiter als abwesend gespeichert“.
- `icon`: Standard `check`, für Zustände wie offline `info`.
- `actionLabel` und `onAction`: die eine Aktion, meist „Rückgängig“.

## Einsatz

- Nach Aktionen, die sich zurücknehmen lassen: Abwesenheit eintragen, Note festlegen.
- Zustände, die bleiben, etwa „Offline: Änderungen werden später gespeichert“, solange sie gelten.
- Hinweise, die eine Handlung verlangen: `Notice`.

## Regeln

- Toasts immer in `ToastRegion`, eine pro Seite.
- Höchstens ein Toast zugleich. Ein neuer ersetzt den alten.
- Die Seite blendet den Toast nach etwa sechs Sekunden aus, aber nicht, solange er den Fokus oder den Mauszeiger hat.
