## Was

<!-- Ein, zwei Sätze: was dieser Pull Request macht und für wen. -->

## Bereich

<!-- Person und Ordner, z. B. Person 3, pools -->

## Schnittstellen

<!-- Neue oder geänderte Funktionen, Typen oder Tabellen, die andere benutzen. Sonst „Keine“. -->

## Prüfen

- [ ] `npm run lint` und `npm test` in `backend/` und `frontend/` grün
- [ ] Nur Dateien aus meinem Bereich geändert, oder unten begründet
- [ ] Neue Migration hat RLS und den `updated_at`-Trigger
- [ ] Neue Seeds dürfen mehrfach laufen (`on conflict do nothing`)
- [ ] Oberfläche nur mit `@/ui` und Tokens, Texte nach dem Brand Book
- [ ] Screenshot bei Änderungen an der Oberfläche
