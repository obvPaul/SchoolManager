SchoolManager erfasst im Unterricht der 5aWI, wer in welcher Stunde da war, und rechnet daraus einen Notenvorschlag. Die Gestaltung heißt Klassenbuch: Papier, Tinte und ein Kästchen je Stunde. Lehrkräfte öffnen die App mehrmals am Tag, deshalb bleibt die Oberfläche ruhig. Farbe steht nur dort, wo sie etwas aussagt: im Anwesenheitsraster, bei Abwesenheiten und beim Notenvorschlag.

## Grundsätze

- Das Kästchen ist die Grundform. Logo, Anwesenheitsraster, Notenskala, Schalterknopf und Ladeanzeige bestehen aus Kästchen mit `radius-xs`. Kreise oder Punkte als Statusmarken gibt es nicht.
- Anwesend bleibt leise, abwesend wird betont. Eine anwesende Person braucht keine Aufmerksamkeit, eine Abwesenheit schon.
- Die Lehrkraft entscheidet. Was das System vorschlägt, ist violett (`accent`). Was eine Lehrkraft festgelegt hat, steht in `primary`.
- Gespeichert wird automatisch. Erfassen braucht keinen Speichern-Button, die Liste zeigt „Gespeichert um 10:52“.
- Jede Ansicht hat eine Hauptaktion und höchstens zwei violette Stellen.

## Inhalt und Sprache

Schreiben Sie österreichisches Deutsch, kurz und neutral. Wo eine Anrede nötig ist, gilt „Sie“, für Lehrkräfte wie für Schüler.

- Titel benennen den Kontext: „Freitag, 4. Dezember“, „5aWI SWP1“, „Tobias Berger“. Keine Begrüßung.
- Buttons sind Verben, oft mit Objekt: „Note festlegen“, „Exportieren“, „Erfassen“, „Abbrechen“. Nie „OK“ oder „Ja“.
- Überschriften, Beschriftungen, Buttons, Tags und einzeilige Hinweise enden ohne Punkt. Absätze aus mehreren Sätzen behalten ihre Punkte.
- Titel, Überschriften, Beschriftungen, Buttons, Tags und Legenden beginnen immer mit einem Großbuchstaben, auch wenn das erste Wort kein Nomen ist: „Offen“, „Anwesend“, „Kompakt, für das Handy“. Das gilt auch für jeden Teil einer Metazeile nach dem Mittelpunkt („SWP1 · Freitags 1. und 2. Stunde“) und für die Zeile unter einer großen Zahl („Von 7 anwesend, 2 offen“).
- Danach gilt die normale Rechtschreibung. Keine Versalien, keine gesperrten Labels. Code-Namen wie `check`, `ghost` oder `md` bleiben so, wie sie im Code heißen.
- Keine Emojis, keine Ausrufezeichen, keine Werbesprache.
- Zwischen Zahl und Einheit steht ein geschütztes Leerzeichen: `93 %`, `29. Jänner`, `EDV 3`.
- Monate auf Österreichisch: Jänner, kurz „Jän“. Kurze Daten „Fr 4. Dez“, lange „Freitag, 4. Dezember“, Wochen „KW 49“.
- Uhrzeiten mit Doppelpunkt, Zeiträume mit Halbgeviertstrich: „10:45–11:35“.
- Dezimalzahlen mit Komma („Ø 2,3“), Anteile ganzzahlig („96 %“).
- Einzahl und Mehrzahl stimmen: „1 Fehlstunde“, „6 Fehlstunden“, „11 von 12 anwesend“.
- Noten tragen ihr Wort, wo Platz ist: 1 Sehr gut, 2 Gut, 3 Befriedigend, 4 Genügend, 5 Nicht genügend.
- Fehlermeldungen sagen, was zu tun ist: „Höchstens 100 Prozent“, „Bitte ein Semester wählen“.
- Hinweise nennen den konkreten Fall: „Noch nicht erfasst“ mit „Fr 27. Nov, 5. Stunde, 5aWI SWP2“ darunter.

| Situation | So | Nicht so |
| --- | --- | --- |
| Seitentitel | Freitag, 4. Dezember | Willkommen zurück, Martina! |
| Hauptaktion | Note 4 festlegen | OK |
| Speicherstand | Gespeichert um 10:52 | Erfolgreich gespeichert! |
| Leere Ansicht | Heute kein Unterricht | Keine Daten vorhanden |
| Rückmeldung | Noah Reiter als abwesend gespeichert | Aktion ausgeführt |
| Kennzahl | 20 Fehlstunden, 6 davon Tobias Berger | 20 (+12 %) 🚀 |

## Farbe

Die Palette hat fünf Farben, jede mit einer festen Rolle. Komponenten verwenden nur die Rollen-Tokens, nie die `palette-*`-Werte direkt.

| Palette | Wert | Rolle |
| --- | --- | --- |
| `palette-violet` | #89147F | `accent`: Logo-Zeichen, laufende Stunde, Notenvorschlag, Fehlerrahmen. Als große Fläche nur auf der Anmeldeseite |
| `palette-paper` | #FDFFFC | `surface` im hellen Modus, Text auf dunklen Flächen |
| `palette-mauve` | #AE8799 | `absent`: Abwesenheiten |
| `palette-blue` | #28587B | `present`: Anwesenheiten |
| `palette-ink` | #36382E | `ink` und `primary` im hellen Modus, `surface-strong` im dunklen |

- Die Seite liegt auf `bg`, Karten und Listen auf `surface`, Menüs, Dialoge und die Navigationspille auf `surface-raised`, Kennzahlen und Nebeninformationen auf `surface-sunken`. Toasts stehen umgekehrt auf `primary` mit `on-primary`, damit sie sich vom Inhalt abheben.
- Text in `ink`. Metazeilen, Tabellenköpfe und inaktive Navigation in `ink-2`, Zeitangaben und Bildunterschriften in `ink-3`. `ink-3` nie für Fließtext.
- Haarlinien in `line`, Outline-Tags und offene Kästchen in `line-strong`, Rahmen von Eingabefeldern, Checkboxen und Schaltern in `line-control`.
- Auf farbigen Flächen bleibt der Text `ink`. Tags, Hinweise und die Zeile einer abwesenden Person färben nur die Fläche (`present-soft`, `absent-soft`, `accent-soft`). Helle Schrift gibt es nur auf gefüllten Zuständen: `on-primary` auf `primary`, `on-absent` auf `absent-strong`, `on-accent` auf `accent`.
- `accent` höchstens zweimal pro Ansicht. Ein drittes Violett ist meist ein Hinweis, der in `ink` gehört.
- Anwesenheit in `present`, Abwesenheit in `absent`. Auf `bg` und `surface-sunken` ist `absent` zu blass, dort `absent-strong` nehmen. Die beiden unterscheiden sich auch in der Helligkeit, und der Umschalter trägt Häkchen und Kreuz. So hängt nichts an der Farbe allein.
- Rot gibt es nicht. Ein Fehler zeigt sich in `error` (gleich `accent`): Rahmen des Feldes und `alert`-Icon, die Meldung selbst in `ink`.
- Keine Verläufe, kein Glühen, keine farbigen Schatten, kein Glas, kein Weichzeichner.
- Im dunklen Modus wird `primary` zu Papier mit dunkler Schrift. Tiefe entsteht über hellere Flächen, eine Haarlinie und eine Lichtkante oben. Die `shadow-*`-Tokens liefern das im dunklen Modus von selbst.
- Den Modus mit `ThemeToggle` oder `applyTheme` wechseln. Beide setzen `data-theme` am html-Element und schalten Übergänge während des Wechsels ab.

Kontrast: `ink` erreicht auf allen Flächen mindestens 9,4:1 (hell) und 12,6:1 (dunkel), `ink-2` mindestens 6,1:1, `ink-3` mindestens 4,5:1. Die Werte je Token stehen in den Token-Notizen.

## Schrift

Zwei Familien: Newsreader für Überschriften, Söhne von Klim für alles andere.

| Familie | Wofür | Stile |
| --- | --- | --- |
| Newsreader | Überschriften ab 24 px, große Zahlen | `t-display-xl`, `t-display`, `t-title`, `t-heading`, `t-figure`, `t-numeral` |
| Söhne | alles, was man bedient oder liest | `t-lead`, `t-body`, `t-ui`, `t-ui-strong`, `t-label`, `t-caption` |
| Hanken Grotesk | Ersatz, solange Söhne fehlt | dieselben Stile wie Söhne |

- `t-ui` (15 px) ist die Standardschrift der App. Fließtext in `t-body`, Einleitungen in `t-lead` mit höchstens 36rem Breite.
- Söhne in Buch (400) und Kräftig (500). Halbfett (600) nur für Initialen im Avatar. Hierarchie entsteht aus Größe und Schriftart, nicht aus fetten Überschriften.
- Newsreader nie unter 24 px, nie für Buttons, Beschriftungen oder Fließtext und nie kursiv als Akzentwort.
- Die kleinste Schrift ist `t-caption` mit 13 px.
- Alle Zahlen stehen in Tabellenziffern (`font-variant-numeric: tabular-nums`). Die Komponenten setzen das bereits. Zwischen Ziffern setzt Söhne den Doppelpunkt von selbst höher, Uhrzeiten wie 10:45 brauchen keine Sonderbehandlung.
- Unter 600 px wird `t-display` zu `t-title` und `t-display-xl` zu 44 px.

### Söhne und ihre Lizenz

- Söhne ist eine kommerzielle Schrift der Klim Type Foundry und liegt deshalb nicht in `fonts/`. Newsreader und Hanken Grotesk stehen unter der SIL Open Font License und liegen dort als Dateien.
- `font-sans` nennt Söhne zuerst. Ist sie auf dem Gerät installiert, erscheint sie, sonst übernimmt Hanken Grotesk mit denselben Gewichten. Söhne läuft rund 2 % breiter, die Komponenten haben dafür Platz.
- Für die veröffentlichte App braucht es eine Webfont-Lizenz von Klim. Die lizenzierten WOFF2-Dateien kommen nach `fonts/` und in `type.fonts`, danach sehen alle Söhne.
- Klims kostenlose Testschriften sind nur zum Ausprobieren innerhalb der eigenen Organisation erlaubt, nicht für die fertige App.
- Das PDF-Specimen ist zum Ansehen da. Schriften daraus zu ziehen verstößt gegen die Lizenz.

## Abstände, Radien und Maße

- Alles liegt auf dem 4-px-Raster, von `space-1` (4 px) bis `space-24` (96 px). Innerhalb einer Gruppe ist der Abstand kleiner als zwischen Gruppen: Zeilen `space-3`, Karteninnenraum `space-6`, Abschnitte `space-8`. Der Seitenrand beträgt 3 % der Fensterbreite, mindestens `space-4`, am Desktop also etwa `space-10`.
- Radien sind verschachtelt, innen gleich außen minus Abstand. Kästchen und Checkbox `radius-xs`, Bedienelemente `radius-md`, die Spur von Segment-Schaltern `radius-lg` (12 plus 4 px Abstand), Karten `radius-xl`, Dialoge `radius-2xl`, Tags und Avatare `radius-full`.
- Höhen: `control-sm` 32 px, `control-md` 40 px, `control-lg` 48 px. Auf Touch-Geräten ist jede Trefferfläche mindestens 44 px groß, kleine IconButtons vergrößern sie unsichtbar.
- Inhalt höchstens `content-max` breit, die Kopfleiste ist `nav-height` hoch.
- Breakpoints `bp-sm` (600 px), `bp-md` (900 px) und `bp-lg` (1200 px), in Media Queries als feste Werte.
- Keine Karte in der Karte. Listen und Tabellen laufen bis an den Kartenrand (`Card` mit `flush`).
- Schatten bleiben klein und neutral: `shadow-sm` für gewählte Segmente und den Schalterknopf, `shadow-md` für Leisten, `shadow-float` für Menüs, Toasts und Dialoge.

## Bewegung

- Hover, Drücken und Umschalter in `duration-fast` (120 ms), Menüs in `duration-base` (180 ms), Dialoge und Toasts in `duration-slow` (280 ms). Austritte etwa 20 % kürzer.
- Was hereinkommt, nutzt `ease-out`, Bewegung über den Bildschirm `ease-in-out`. Kein Federn, kein Bounce.
- Buttons geben beim Drücken leicht nach (`scale: 0.97`). Menüs öffnen ab `scale: 0.96` aus Richtung des Auslösers, über `--origin`.
- Ein Fehler schüttelt das Feld einmal kurz. Die Zahl über der Anwesenheitsliste pulsiert einmal, wenn sich der Stand ändert. Skeletons atmen langsam in der Deckkraft.
- Was oft benutzt wird, bewegt sich kaum. Kein Einblenden beim Scrollen.
- `prefers-reduced-motion` schaltet Animationen und Übergänge ab.

## Icons

- Ein eigener Satz aus 33 Pixel-Icons auf einem Raster von 11 × 11 Kästchen, im Code über `Icon`. Größen nur 22, 33 und 44 px, damit jedes Kästchen auf ganzen Pixeln liegt.
- Icons übernehmen die Textfarbe (`currentColor`), meist `ink` oder `ink-2`. Farbig sind nur zwei feste Fälle: `check` in `present`, wenn etwas erfasst oder gespeichert ist, und `alert` in `accent` bei Fehlern und offenen Aufgaben.
- Ein Icon bedeutet überall dasselbe (`ICON_MEANINGS`): `check` für anwesend und gespeichert, `x` für abwesend und schließen, `alert` für Achtung und Fehler, `info` für Informationen, `grade` für Noten, `users` für Gruppen, `door` für Räume, `download` für Exportieren.
- Dekorative Icons bleiben für Screenreader stumm. Ein Icon ohne Text braucht `label`, `IconButton` verlangt es.
- Keine Emojis und keine Icons aus anderen Sätzen. Fehlt ein Icon, wird es auf demselben Raster gezeichnet.
- Die Gruppe Icons enthält jedes Icon als SVG in `palette-ink`.

## Logo

- Das Zeichen besteht aus neun Kästchen, das letzte nur als Rahmen: die Stunde, die noch nicht erfasst ist. Daneben steht „SchoolManager“ in Newsreader 400.
- Im Code immer `Logo` verwenden: `md` in der Kopfleiste, `lg` auf der Anmeldeseite, `markOnly`, wo der Platz fehlt, `inverse` auf `palette-violet`.
- Das Zeichen in `accent`, der Name in `ink`. Auf Violett beides in Papier.
- Das Zeichen nicht drehen, nicht umfärben, das letzte Kästchen nicht füllen und keinen Schatten anbringen. Den Namen nicht in einer anderen Schrift setzen.
- Die Gruppe Logo enthält das Logo für helle und dunkle Flächen und für Violett, dazu das Zeichen allein.

## Anmeldung mit Google

- Der einzige Weg in die App ist das Google-Konto der Schule, über `GoogleSignInButton` mit dem Text „Mit Google anmelden“.
- Das G bleibt in Googles vier Farben. Rahmen und Fläche folgen Googles Vorgaben für hell und dunkel und werden nicht an die Palette angepasst.
- Darunter steht, wer sich anmelden kann: „Nur Konten der Schule sind freigeschaltet“.

## Komponenten einsetzen

- Pro Ansicht ein `Button` mit `variant="primary"`, alles Weitere `secondary` oder `ghost`.
- Jede angemeldete Seite steckt in `AppShell`: `TopBar` mit höchstens fünf Bereichen, auf dem Handy `TabBar` mit drei bis fünf Bereichen samt Icon, darin `PageHeader` mit genau einer h1.
- Anwesenheit erfassen: `LessonStrip` zeigt den Tag, `AttendanceList` die gewählte Stunde. „Offene auf anwesend setzen“ füllt alle offenen Einträge in einem Schritt.
- Anwesenheit über das Semester zeigt `AttendanceGrid`. Anteile unter 85 % werden in der Prozentspalte betont.
- Den Notenvorschlag zeigt `GradeSuggestion` mit seiner Grundlage (`basis`) und einem Satz Erklärung. Das Festlegen bestätigt ein `Dialog`, danach meldet ein `Toast` mit „Rückgängig“.
- Hinweise, die stehen bleiben, sind `Notice`. Rückmeldungen, die wieder verschwinden, sind `Toast`.
- Beim Laden steht `Skeleton` in der Form des Inhalts. Fehlt Inhalt, nennt `EmptyState` den nächsten Schritt.
- Mehrere Werte pro Person stehen in `DataTable`, Zahlen rechtsbündig (`numeric`).

## Barrierefreiheit

- Text erreicht 4,5:1 auf seiner Fläche, Rahmen von Bedienelementen und Icons 3:1, in beiden Modi.
- Der Tastaturfokus ist ein Ring in `focus`, 2 px breit mit 2 px Abstand. Er wird nie entfernt.
- `SegmentedControl`, `Tabs`, `AttendanceToggle`, `GradeScale` und `Menu` bedient man mit den Pfeiltasten sowie Pos1 und Ende. Escape schließt Menü und Dialog, der Dialog gibt den Fokus an den Auslöser zurück.
- Anwesenheit hängt nie an der Farbe allein: Umschalter tragen Text und Icon, das Raster liefert Screenreadern eine Zusammenfassung je Person.
- Jede Seite beginnt mit dem Sprunglink „Zum Inhalt springen“.
- Avatare sind dekorativ, der Name steht immer daneben.

## Nicht verwenden

- Rot, auch nicht für Fehler
- Verläufe, Glühen, Glas, Weichzeichner und farbige Schatten
- Farbige Schrift in Buttons und Tags, Punkte vor dem Text eines Tags
- Punktraster oder Korn als Hintergrund
- Versalien mit Sperrung als Beschriftung
- Kursive Akzentwörter in Überschriften
- Karten mit farbigem Rand an einer Seite
- Emojis, Ausrufezeichen und Begrüßungen als Titel
- Kreise als Statusmarken
- Söhne-Dateien ohne Webfont-Lizenz, auch nicht aus dem PDF-Specimen
