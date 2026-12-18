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

### Google-Login einrichten

Bis zur Anmeldung mit Microsoft 365 gibt es Google und E-Mail mit Passwort. E-Mail funktioniert sofort. Für Google auf der VM:

1. In der Google Cloud Console einen OAuth-Client vom Typ „Webanwendung“ anlegen. Als Weiterleitungs-URI `http://<vm-adresse>:54321/auth/v1/callback` eintragen.
2. Auf der VM in `supabase/.env` (nicht committen) `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID` und `SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET` setzen.
3. In `supabase/config.jsonc` unter `auth.external.google` `"enabled": true` setzen und `npx supabase stop && npx supabase start` ausführen.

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

## App auf der VM hosten

Auf der VM (`10.115.3.46`) läuft die fertige App für alle im Schulnetz unter http://10.115.3.46:3000. Das Backend liefert dort auch die gebaute Oberfläche aus, deshalb reicht ein Port. `pm2` hält die App am Laufen, auch nach dem Schließen von SSH.

### Einmalig einrichten

Im Repo auf der VM (`~/SchoolManager`) zwei env-Dateien anlegen. Die Keys kommen aus `npx supabase status`.

`backend/.env`:

```
PORT=3000
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_ANON_KEY=<publishable key>
SUPABASE_SERVICE_ROLE_KEY=<secret key>
CORS_ORIGIN=http://10.115.3.46:3000
FRONTEND_DIST=../frontend/dist
```

`frontend/.env` (die Adresse muss vom Browser der Nutzer erreichbar sein, deshalb die IP):

```
VITE_SUPABASE_URL=http://10.115.3.46:54321
VITE_SUPABASE_ANON_KEY=<publishable key>
VITE_API_URL=/api
```

Dann:

```bash
sudo ufw allow 3000/tcp        # nur nötig, wenn ufw aktiv ist
npm run deploy                 # holt main, spielt Migrationen ein, baut und startet
npx pm2 startup                # zeigt einen sudo-Befehl, den einmal ausführen: startet die App nach einem Neustart der VM
```

### Neue Version einspielen

Nach jedem Merge auf `main` auf der VM:

```bash
cd ~/SchoolManager && npm run deploy
```

Das holt den neuen Code, spielt neue Migrationen in die gemeinsame Datenbank ein, baut und startet die App neu.

### Nützliche Befehle

```bash
npx pm2 status                 # läuft die App?
npx pm2 logs schoolmanager     # Ausgaben und Fehler
npx pm2 restart schoolmanager  # neu starten
```

Supabase startet nach einem Neustart der VM mit `npx supabase start -x realtime,storage-api,imgproxy,edge-runtime,logflare,vector,supavisor`.
