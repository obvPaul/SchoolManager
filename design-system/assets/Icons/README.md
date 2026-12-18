Die 33 Pixel-Icons als SVG, eingefärbt in `palette-ink` (#36382E), auf einem Raster von 11 × 11 Kästchen. In React immer die Komponente `Icon` verwenden: Sie färbt mit der Textfarbe (`currentColor`) und passt sich damit dem dunklen Modus an.

- Größen nur 22, 33 oder 44 px, damit jedes Kästchen auf ganzen Pixeln liegt. Die Dateien sind 22 px groß.
- Jedes Icon hat eine feste Bedeutung, nachzulesen in `ICON_MEANINGS`: `check` anwesend und gespeichert, `x` abwesend und schließen, `alert` Achtung und Fehler, `grade` Note, `users` Gruppe, `door` Raum.
- Für dunkle Flächen die Füllfarbe auf `ink` des dunklen Modus (#F0F1EC) setzen. Weitere Farben bekommen die Icons nicht.
- Neue Icons auf demselben Raster zeichnen: volle Kästchen, keine Rundungen, keine halben Pixel.
