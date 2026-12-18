# Design-System „Klassenbuch“ im Code verwenden

Dieser Ordner ist die einzige Quelle für das Aussehen des SchoolManagers. Das Original liegt als Claude Design unter https://claude.ai/artifact/DYNz54TKJqwWYdeyTMLPA2. Der Link ist nur mit Anmeldung erreichbar, deshalb liegen hier alle Dateien im Repo.

## Was wo liegt

| Pfad | Inhalt |
| --- | --- |
| `README.md` | Brand Book: Grundsätze, Sprache, Farbe, Schrift, Abstände, Bewegung. Vor jeder Oberflächenarbeit lesen |
| `tokens.json` | Alle Design-Tokens (Farben hell/dunkel, Schrift, Abstände, Radien, Schatten, Bewegung) |
| `tokens.css` | Daraus erzeugte CSS-Variablen, `@font-face` und Textklassen `t-*` |
| `components/src/*.tsx` | React-Quellcode aller Komponenten, exportiert über `components/src/index.ts` |
| `components/bundle.css` | Stile der Komponenten (Klassen beginnen mit `sm-`) |
| `components/index.d.ts` | Typen aller Komponenten-Props |
| `components/<Name>/README.md` | Wann und wie man die Komponente benutzt |
| `components/<Name>/preview.html` | Vorschau im Browser, inkl. Beispielseiten (`LoginPage`, `StudentPage`, `TeacherTodayPage` …) |
| `assets/Icons/` | 33 Pixel-Icons (11 × 11) als SVG |
| `assets/Logo/` | Logo und Zeichen in hell, dunkel, Papier, Google-„G“ |
| `fonts/` | Newsreader und Hanken Grotesk (OFL) |
| `scripts/build-tokens.mjs` | Erzeugt `tokens.css` neu, wenn sich `tokens.json` ändert |

## Einbinden im Frontend

Das Frontend importiert die Komponenten direkt aus diesem Ordner, es gibt keine Kopie. In `frontend/src/ui/index.ts`:

```ts
import '../../../design-system/tokens.css';
import '../../../design-system/components/bundle.css';
export * from '../../../design-system/components/src';
```

Im restlichen Frontend immer `import { Button, Card } from '@/ui'`, nie direkt aus `design-system/`.

Dunkelmodus: `ThemeToggle` oder `applyTheme('dark')` setzt `data-theme` am `html`-Element.

## Regeln

- Nur Komponenten aus diesem Ordner verwenden. Keine eigenen Buttons, Karten, Felder, Tabellen, Dialoge oder Tags bauen.
- Fehlt etwas, zuerst aus vorhandenen Komponenten zusammensetzen. Reicht das nicht, die neue Komponente hier unter `components/src/` im selben Stil ergänzen (mit `README.md`) und im PR erwähnen.
- Farben, Abstände, Radien und Schatten nur über die Variablen aus `tokens.css` (`var(--ink)`, `var(--space-4)` …), nie als feste Werte und nie die `palette-*`-Werte direkt.
- Seiten an den Beispielseiten orientieren (`LoginPage`, `StudentPage`, `StudentMobilePage`, `TeacherTodayPage`, `TeacherGroupPage`, `GradeReviewPage`).
- Kein Rot. Text auf Buttons und Tags immer in `ink`, Farbe nur in der Fläche. `accent` (Violett) höchstens zweimal pro Ansicht.
- Titel, Labels, Buttons und Tags beginnen groß und enden ohne Punkt. Österreichisches Deutsch.
- Schrift: `var(--font-sans)` für Text und Bedienelemente, `var(--font-serif)` nur für Überschriften ab 24 px. Söhne ist lizenzpflichtig und liegt nicht im Repo; ohne Söhne springt Hanken Grotesk ein.
- Dateien in diesem Ordner nur ändern, wenn es im PR begründet ist. `tokens.css` nie von Hand bearbeiten.
