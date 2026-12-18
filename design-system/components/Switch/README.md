Ein-Aus-Schalter für Einstellungen, die sofort gelten. Der Griff ist ein Kästchen.

## Daten

- `checked` und `onChange(checked)`: gesteuert.
- `label`: Pflicht, steht rechts neben dem Schalter.

## Einsatz

- Einstellungen im Profil, etwa „Erinnern, wenn eine Stunde nicht erfasst ist“ oder „Fotos aus dem Google-Konto zeigen“.
- Optionen in einem Formular, das erst mit einer Aktion gilt: `Checkbox`.

## Regeln

- Die Wirkung tritt sofort ein. Scheitert das Speichern, springt der Schalter zurück und ein `Toast` nennt den Grund.
- Die Beschriftung nennt die Einstellung, nicht den Zustand: „Wochenbericht per E-Mail“, nicht „Ein“.
