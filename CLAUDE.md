# SchoolManager

Diese Datei gilt für jede Person und jede KI, die an diesem Repo arbeitet.

## Projektkontext

Wir sind ein Team aus 6 Leuten und bauen im Unterricht Softwareentwicklung den **SchoolManager**. Jede Person baut eine Funktion komplett (Datenbank, API, Tests, Oberfläche). Alle arbeiten parallel mit KI im selben GitHub-Repo `obvPaul/SchoolManager`. Der Code soll am Ende so aussehen, als hätte ihn eine Person geschrieben. Halte dich deshalb streng an die Regeln in dieser Datei.

## Stack

- Backend: Node + TypeScript + Express, Eingaben mit zod prüfen, Tests mit Vitest (+ supertest für Routen).
- Frontend: React + TypeScript mit Vite, React Router, Tests mit Vitest + React Testing Library.
- Datenbank und Login: Supabase, lokal installiert auf unserer VM. Schema nur über SQL-Migrationen in `supabase/migrations/`. Row Level Security ist auf jeder Tabelle an.
- Design: Design-System „Klassenbuch“, liegt komplett im Repo unter `design-system/`. **Pflicht vor jeder Oberflächenarbeit:** `design-system/VERWENDUNG.md` und `design-system/README.md` (Brand Book) lesen, dazu das `README.md` jeder Komponente, die du benutzt (`design-system/components/<Name>/README.md`). Die Props stehen in `design-system/components/index.d.ts`, Beispielseiten (`LoginPage`, `StudentPage`, `StudentMobilePage`, `TeacherTodayPage`, `TeacherGroupPage`, `GradeReviewPage`) zeigen, wie fertige Seiten aussehen sollen.
- Komponenten im Frontend immer über `import { … } from '@/ui'` holen (re-exportiert das Design-System). Keine eigenen Buttons, Karten, Felder, Tabellen, Dialoge oder Tags bauen. Farben, Abstände, Radien und Schatten nur über die CSS-Variablen aus `design-system/tokens.css` (`var(--ink)`, `var(--space-4)` …), nie feste Werte, keine Tailwind- oder andere UI-Bibliothek. Fehlt eine Komponente, zuerst aus vorhandenen zusammensetzen; reicht das nicht, im PR begründen und im selben Stil unter `design-system/components/src/` ergänzen.

## Design

Ausführlich in `design-system/VERWENDUNG.md` und im Brand Book `design-system/README.md`. Das Wichtigste:

- Das Frontend importiert das Design-System direkt aus `design-system/`, es gibt keine Kopie. `frontend/src/ui/index.ts` lädt `tokens.css` und `bundle.css` und re-exportiert `design-system/components/src`. Im Frontend immer `import { Button, Card } from '@/ui'`, nie direkt aus `design-system/`.
- Nur Komponenten aus `@/ui` verwenden. Keine eigenen Buttons, Karten, Felder, Tabellen, Dialoge oder Tags bauen. Fehlt etwas, zuerst aus vorhandenen Komponenten zusammensetzen. Reicht das nicht, die neue Komponente unter `design-system/components/src/` im selben Stil ergänzen (mit `README.md`), im PR begründen und im Smoke-Test `frontend/src/ui/ui.test.tsx` ein Beispiel eintragen.
- Icons und Logo nur über `<Icon name="…" />` und `<Logo />`, keine SVG-Dateien kopieren.
- Farben, Abstände, Radien und Schatten nur über die Variablen aus `tokens.css` (`var(--ink)`, `var(--space-4)` …), nie als feste Werte und nie die `palette-*`-Werte direkt. `tokens.css` nie von Hand bearbeiten, sondern `tokens.json` ändern und `design-system/scripts/build-tokens.mjs` laufen lassen.
- Seiten an den Beispielseiten orientieren (`LoginPage`, `StudentPage`, `StudentMobilePage`, `TeacherTodayPage`, `TeacherGroupPage`, `GradeReviewPage`).
- Kein Rot. Text auf Buttons und Tags immer in `ink`, Farbe nur in der Fläche. `accent` (Violett) höchstens zweimal pro Ansicht.
- Titel, Labels, Buttons und Tags beginnen groß und enden ohne Punkt. Österreichisches Deutsch.
- Schrift: überall Geist über `var(--font-sans)`, Überschriften über die Stile `t-display` bis `t-heading`. Keine Serifenschrift, nichts kursiv.
- Hell und Dunkel: `useTheme()` aus `frontend/src/lib/theme.ts` mit `<ThemeToggle theme={theme} onChange={setTheme} />`. Die Wahl liegt in `localStorage`, ohne Wahl gilt die Einstellung des Systems. Den Modus nie selbst über `data-theme` setzen, immer über `applyTheme`.

## Ordnerstruktur

```
backend/src/app.ts                       Router registrieren (nur eine Zeile pro Modul)
backend/src/lib/                         supabase-Client, AppError, requireAuth, requireRole
backend/src/modules/<feature>/
  <feature>.routes.ts                    nur HTTP: Eingabe prüfen, Service aufrufen, Antwort senden
  <feature>.service.ts                   die ganze Logik
  <feature>.schema.ts                    zod-Schemas
  <feature>.service.test.ts              Unit-Tests
  <feature>.routes.test.ts               Routentests
design-system/                           Design-System „Klassenbuch“ (Komponenten, Tokens, Icons, Schriften)
frontend/src/ui/index.ts                 re-exportiert design-system/ als '@/ui'
frontend/src/lib/api.ts                  gemeinsamer API-Client
frontend/src/layout/                     App-Rahmen und Navigation
frontend/src/features/<feature>/         Seiten, Hooks, Komponenten, *.test.tsx
shared/types/<feature>.ts                Typen, die Backend und Frontend teilen
supabase/migrations/<zeitstempel>_<feature>_<was>.sql
supabase/seeds/<nr>_<feature>.sql        Testdaten, eine Datei pro Modul
```

## Code-Regeln

- API-Antworten immer `{ data: ... }` bei Erfolg, `{ error: { code, message } }` bei Fehlern. Im Service Fehler als `new AppError(status, code, message)` werfen, nie selbst `res.status(...)` im Service.
- Alle Routen unter `/api`. Jede Route hinter `requireAuth`, Lehrer-Aktionen zusätzlich hinter `requireRole('teacher')`. Der eingeloggte User ist `req.user` (`{ id, role }`).
- Datenbank-Spalten englisch in snake_case, TypeScript camelCase. Jede Tabelle hat `id uuid primary key default gen_random_uuid()`, `created_at`, `updated_at`.
- Zeiten als ISO-String in UTC speichern und übertragen, in der Oberfläche in Europe/Vienna anzeigen.
- Keine `any`, keine auskommentierten Code-Reste, kein `console.log` im fertigen Code (im Backend sind `console.warn` und `console.error` für Fehler erlaubt, die nicht weitergeworfen werden). Kurze Funktionen, sprechende Namen auf Englisch.
- Jede Service-Funktion hat mindestens einen Test für den Erfolgsfall und einen für den Fehlerfall. Supabase wird in Unit-Tests gemockt.
- Oberflächentexte nach `design-system/README.md`, Abschnitt „Inhalt und Sprache“: österreichisches Deutsch (Jänner, Noten 1–5 mit Wort), Titel, Labels und Buttons beginnen groß, ohne Punkt am Ende, Buttons sind Verben, keine Emojis und Ausrufezeichen. Kein Rot. Text auf Buttons und Tags immer in Tinte (`ink`), Farbe nur in der Fläche. Violett (`accent`) höchstens zweimal pro Ansicht.

## Bausteine im Backend

- Jedes Modul hat einen Router in `modules/<feature>/<feature>.routes.ts`, der in `app.ts` schon unter `/api` eingebunden ist. Pfade im Router vollständig angeben: `subjectsRouter.get('/subjects/:id', …)`. `app.ts` nicht anfassen.
- Route: `router.get('/…', requireAuth, async (req, res) => { const { user, db } = currentUser(req); … })`. `db` ist der Supabase-Client im Namen des Users (RLS greift), `supabaseAdmin` aus `lib/supabase.ts` nur, wenn der User es selbst nicht darf. Lehrer-Routen zusätzlich mit `requireRole('teacher')`.
- Services bekommen den Client als ersten Parameter (`listSubjects(db, userId)`), damit Tests ihn einfach ersetzen können. Das gilt auch für Funktionen, die andere Module aufrufen, z. B. `assertTeacherOf(db, userId, subjectId)`.
- Unit-Tests: `mockSupabase({ <tabelle>: mockQuery({ data, error }) })` aus `backend/src/test/supabaseMock.ts`. Routentests mocken `lib/supabase.js` (Beispiel: `modules/auth/auth.routes.test.ts`).
- `profiles`: alle Eingeloggten lesen `id, full_name, role`, die E-Mail nur über das Backend. Fremdschlüssel auf Personen zeigen auf `profiles(id)`. Die Rolle steht in `req.user.role` und ist `null`, bis die Person sie beim ersten Login wählt.
- `updated_at` setzt die Funktion `public.set_updated_at()` aus der Migration `auth_profiles`: `create trigger <tabelle>_set_updated_at before update on public.<tabelle> for each row execute function public.set_updated_at();`
- Shared-Typen nur mit `import type { … } from '@shared/<feature>'` verwenden. In `shared/types/` stehen nur Typen, keine Funktionen oder Konstanten: das gebaute Backend kann `@shared` zur Laufzeit nicht auflösen. Regeln und Berechnungen (Buchungsfrist, Notenschnitt …) liegen im Backend-Modul, die API schickt die fertigen Werte mit.

## Datenbank und Testdaten

- Die gemeinsame Datenbank läuft auf der VM. Neue Migrationen kommen nur über einen gemergten Pull Request dorthin (`npm run deploy` auf der VM). Bis dahin gegen die Typen arbeiten und Supabase mocken.
- Migrationen nie nachträglich ändern, wenn sie schon in `main` sind. Für Änderungen eine neue Migration anlegen.
- Testdaten pro Modul in `supabase/seeds/<nr>_<feature>.sql` (Reihenfolge: 01 auth, 02 subjects, 03 pools, 04 bookings, 06 grades). Jeder Seed darf mehrfach laufen (`on conflict do nothing`, feste UUIDs), weil `npm run deploy` alle Seeds bei jedem Deploy einspielt.
- Testkonten (Passwort `schoolmanager`) aus `01_auth_users.sql`: Lehrer `11111111-0000-4000-8000-00000000000<1–2>` (`lehrer1@schoolmanager.test`, `lehrer2@…`), Schüler `22222222-0000-4000-8000-00000000000<1–8>` (`schueler1@schoolmanager.test` … `schueler8@…`).
- `npx supabase db reset` nie auf der VM ausführen, das löscht alle Konten.

## Bausteine im Frontend

- Routen trägt jeder Bereich in `frontend/src/features/<feature>/routes.tsx` ein, nicht in `App.tsx`. Alles dort liegt schon hinter Anmeldung und Rolle und im App-Rahmen (`frontend/src/layout/AppLayout.tsx`). Platzhalter (`PlaceholderPage`) einfach ersetzen.
- Seiten beginnen mit `PageHeader`. Nur für eine Rolle: `<Route element={<ProtectedRoute role="teacher" />}>` um die eigenen Routen.
- Angemeldete Person: `const { profile, role } = useAuth()` aus `@/features/auth/useAuth`.
- API: `api.get<Subject[]>('/subjects')` aus `@/lib/api`, wirft `ApiError` mit `code` und `message`.
- Interne Links als normales `<a href="/subjects/1">` oder `href` in `@/ui`-Komponenten, der App-Rahmen navigiert ohne Neuladen.
- Tests mit Anmeldung: `renderWithAuth(<Seite />, { auth: { profile: testProfile('teacher') }, route: '/…' })` aus `@/test/renderWithAuth`, `api` mit `vi.mock('@/lib/api')` ersetzen.

## Git

- Jede Person arbeitet nur in eigenen Branches, **nie direkt auf `main` committen oder pushen**. Vor dem Start `git checkout main && git pull`, dann neuer Branch `feature/<feature>-<kurz>` (z. B. `feature/bookings-slots`). Für jeden neuen Teil ein neuer Branch von aktuellem `main`.
- Ins `main` kommt Code nur über einen Pull Request, nach grünen Tests und einem Review von einer anderen Person.
- Kleine Pull Requests: erst Migration + Service + Tests, dann Routen, dann Oberfläche.
- Commits auf Englisch im Format `feat(<feature>): ...`, `fix(<feature>): ...`, `test(<feature>): ...`.
- Ändere keine Dateien, die einer anderen Person gehören (siehe Tabelle unten). Brauchst du dort etwas, beschreib es im PR und sag es im Gruppenchat.
- Vor jedem PR: `npm run lint` und `npm test` in `backend/` und `frontend/` müssen grün sein.

## Wem was gehört


| Person | Bereich | Tabellen | Ordnername |
| --- | --- | --- | --- |
| 1 | Grundgerüst, Login, Rollen | profiles | auth |
| 2 | Fächer, Benachrichtigungen | subjects, enrollments, notifications | subjects, notifications |
| 3 | Themenpools, Unterlagen | topic_pools, materials | pools |
| 4 | Prüfungsbuchung | exam_slots, bookings | bookings |
| 5 | Termine, Kalender | (nutzt bookings, exam_slots) | appointments |
| 6 | Noten | grades | grades |

## Arbeitsweise für dich als KI

1. Lies zuerst `CLAUDE.md` und `design-system/VERWENDUNG.md`, schau dir die vorhandene Struktur und ein fertiges Modul an, falls es schon eins gibt, und übernimm dessen Stil.
2. Mach einen kurzen Plan und zeig ihn der Person, mit der du arbeitest, bevor du größere Dateien schreibst.
3. Arbeite in kleinen Schritten. Nach jedem Schritt: Tests laufen lassen, committen.
4. Wenn etwas, das du brauchst, noch nicht im Repo ist (z. B. Tabelle einer anderen Person), schreib gegen die Typen, die in deinem Auftrag stehen, und mocke es in den Tests. Erfinde keine andere Struktur.

## Befehle

```
npm install            # im Root, installiert backend/ und frontend/ mit
npm run dev            # Backend (Port 3000) und Frontend (Port 5173) zusammen
npm test               # alle Tests
npm run lint           # ESLint und Prettier-Check
npm run format         # Prettier schreibt alle Dateien
```
