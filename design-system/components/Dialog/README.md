Bestätigung vor einem Schritt, der Folgen hat, etwa eine Note festzulegen.

## Daten

- `open` und `onClose`: gesteuert. Escape und ein Klick neben den Dialog rufen `onClose`.
- `title`: die Frage mit Gegenstand, etwa „Note 4 für Tobias Berger festlegen?“.
- `children`: ein bis zwei Sätze zu den Folgen, etwa wer es sieht und bis wann es sich ändern lässt.
- `actions`: zuerst die Nebenaktion („Abbrechen“, `secondary`), zuletzt die Hauptaktion („Festlegen“, `primary`).
- `inline`: im Seitenfluss, nur für Vorschauen.

## Einsatz

- Nur vor Schritten, die andere sehen oder die sich nicht von selbst erklären: Note festlegen, eine erfasste Stunde löschen.
- Für Rückmeldungen nach einer Aktion `Toast`.

## Regeln

- Die Hauptaktion wiederholt das Verb des Titels: „Festlegen“, nicht „OK“.
- Beim Öffnen liegt der Fokus auf dem ersten Bedienelement, beim Schließen kehrt er zum Auslöser zurück.
- Keine Formulare mit vielen Feldern im Dialog.
