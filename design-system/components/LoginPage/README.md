Anmeldeseite: links Überschrift, ein Satz zur App und die Anmeldung mit Google, rechts eine violette Fläche mit dem Semester als Kästchenmuster.

## Aufbau

- Links auf `bg`: `Logo` in `lg`, die Überschrift „Anwesenheit, Stunde für Stunde“ in `t-display-xl`, die Einleitung in `t-lead`, `GoogleSignInButton` mit `block` und darunter „Nur Konten der Schule sind freigeschaltet“ in `t-caption`. In der Fußzeile der Hinweis auf Hilfe und `ThemeToggle`.
- Rechts eine Fläche in `palette-violet` mit `radius-2xl`: Kästchen in Papier für anwesend, in `palette-mauve` für abwesend und als Rahmen für Stunden, die noch kommen. Darunter „5aWI im Wintersemester: ein Kästchen je Stunde“.

## Daten

- Vor der Anmeldung gibt es keine Personendaten. Das Muster ist fest gezeichnet, für Screenreader ausgeblendet und zeigt keine echten Einträge.

## Regeln

- Die violette Fläche bleibt der Anmeldeseite vorbehalten.
- Unter 900 px entfällt die Fläche, die Anmeldung steht allein und mittig.
- Scheitert die Anmeldung, steht über dem Button ein `Notice` mit `attention`, etwa „Dieses Konto gehört nicht zur Schule“.
