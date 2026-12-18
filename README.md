# SchoolManager

SchoolManager für Riedman. Schüler sehen ihre Fächer, melden sich zu Überprüfungen an und sehen Noten und Termine. Lehrer legen Themenpools an, vergeben Noten und verwalten die gebuchten Termine.

Regeln für Code, Ordner und Git stehen in [`CLAUDE.md`](CLAUDE.md), das Design-System in [`design-system/VERWENDUNG.md`](design-system/VERWENDUNG.md).

## So startest du das Projekt lokal

### 1. Voraussetzungen

- Node 22 (`nvm use` liest die Version aus `.nvmrc`)
- Zugang zu unserer VM, auf der Supabase läuft

### 2. Supabase auf der VM

Auf der VM läuft Supabase mit der Supabase CLI und Docker. Einmalig im Repo auf der VM:

```bash
npx supabase start       # startet Datenbank, Auth und Studio
npx supabase status      # zeigt API-URL, anon key und service_role key
```

Neue Migrationen aus `supabase/migrations/` spielst du mit `npx supabase migration up` ein. `npx supabase db reset` baut die Datenbank neu auf und lädt danach `supabase/seed.sql`.

### 3. env-Dateien

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Trag dort die Adresse der VM und die Keys aus `supabase status` ein. Der `service_role`-Key gehört nur ins Backend. Die `.env`-Dateien werden nie committet.

### 4. Installieren und starten

```bash
npm install     # im Root, installiert auch backend/ und frontend/
npm run dev     # Backend auf http://localhost:3000, Frontend auf http://localhost:5173
```

Das Frontend leitet `/api` über den Vite-Proxy an das Backend weiter. Prüfen kannst du das unter http://localhost:5173/api/health.

### 5. Vor jedem Pull Request

```bash
npm run lint
npm test
```

Beides muss grün sein. Die GitHub Action prüft dasselbe bei jedem Pull Request.
