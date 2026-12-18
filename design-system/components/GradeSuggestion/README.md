Der Notenvorschlag als großes Moment der App: die Ziffer in Newsreader, das Wort daneben, darunter die Skala von 1 bis 5 und die Grundlage. Die Note legt immer die Lehrkraft fest.

## Daten

- `suggested`: der Vorschlag des Systems, 1 bis 5.
- `value`: die festgelegte Note. Ohne `value` trägt die Karte den Tag „Vorschlag“, mit `value` den Tag „Festgelegt“ und die festgelegte Ziffer.
- `label`: Überschrift, Standard „Notenvorschlag“, etwa „Notenvorschlag SWP“.
- `basis`: woraus der Vorschlag entsteht, als `{ label, value }`, etwa „Tests, 3 von 3“ mit „Ø 4,3“, „Mitarbeit“ mit „Ø 3,4“, „Anwesenheit“ mit „75 %“.
- `note`: ein Satz Erklärung, etwa „Berechnet aus Tests und Mitarbeit. Die Note legen Sie fest.“
- `actions`: meist „Note 4 festlegen“ (`primary`) und „Anpassen“ (`secondary`, Icon `edit`).
- `onChange(grade)`: macht die Skala wählbar, wenn die Lehrkraft anpasst.
- `compact`: kleinere Ziffer für Seitenspalten und das Handy.

## Einsatz

- Auf der Seite zur Notenprüfung einer Person, für Schüler auf ihrer Übersicht ohne `actions`.
- Festlegen immer mit `Dialog` bestätigen lassen.

## Regeln

- Pro Ansicht nur ein `GradeSuggestion` mit großer Ziffer.
- Die Grundlage bleibt sichtbar, auch wenn die Note festgelegt ist.
- Schüler sehen den Vorschlag mit dem Satz, wer die Note bis wann festlegt, und keine Aktionen.
