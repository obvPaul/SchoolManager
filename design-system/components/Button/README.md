Schaltfläche für eine Aktion, in drei Varianten und drei Größen.

## Daten

- `children`: der Text, ein Verb ohne Punkt, etwa „Note festlegen“ oder „Exportieren“.
- `variant`: `primary` für die eine Hauptaktion einer Ansicht, `secondary` (Standard) für alles Weitere, `ghost` für leise Aktionen in Leisten, Listen und Kartenfüßen.
- `size`: `sm` (32 px), `md` (40 px, Standard), `lg` (48 px).
- `icon` und `iconEnd`: ein Icon vor oder nach dem Text, etwa `download` vor „Exportieren“ oder `arrow-right` nach „Gruppe öffnen“.
- `loading`: zeigt drei Kästchen, setzt `aria-busy` und nimmt keine weiteren Klicks an. Der Text bleibt stehen, damit der Button seine Breite behält.
- `block`: volle Breite, etwa im Anmeldeformular oder auf dem Handy.
- Alle Attribute eines `button`, auch `type`, `disabled` und `onClick`.

## Einsatz

- `primary` hat im hellen Modus die Tintenfläche, im dunklen die Papierfläche. Er markiert, was als Nächstes zu tun ist.
- Ein Pfeil am Ende (`iconEnd="arrow-right"`) zeigt, dass es woanders weitergeht.
- Nur ein Icon ohne Text: `IconButton`.

## Regeln

- Pro Ansicht höchstens ein `primary`.
- In Dialogen steht die Nebenaktion links, die Hauptaktion rechts.
- Deaktivierte Buttons sparsam einsetzen. Besser den Button zeigen und beim Klick sagen, was noch fehlt.
- Kein farbiger Text, keine Verläufe, kein Verblassen als einziger Hover-Effekt.
