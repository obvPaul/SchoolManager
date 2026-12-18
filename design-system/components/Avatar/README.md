Rundes Foto oder Initialen einer Person. Rein dekorativ, der Name steht immer daneben.

## Daten

- `name`: voller Name, daraus entstehen die Initialen.
- `src`: Foto aus dem Google-Konto, wenn die Person Fotos erlaubt hat.
- `size`: `sm` (24 px), `md` (32 px, Standard), `lg` (40 px), `xl` (56 px).
- `me`: violetter Ring für die angemeldete Person, etwa im Kontoschalter.

## Einsatz

- Links in Zeilen von Listen und Tabellen (`md`), in der Kopfleiste und im Kontomenü (`lg`).
- `sm` nur, wo Platz fehlt. Die Initialen sind dort 10 px groß und damit die einzige Schrift unter 13 px.

## Regeln

- Nie ohne sichtbaren Namen oder `aria-label` am Auslöser, der Avatar selbst ist für Screenreader ausgeblendet.
- Keine farbigen Hintergründe je Person. Initialen stehen auf `surface-strong`.
