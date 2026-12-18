// Pixel-Icons auf dem 11er-Raster: jedes Icon ist ein Pfad aus Kästchen (1 Einheit = 1 Kästchen).
// Gerendert in 22, 33 oder 44 px, damit jedes Kästchen auf ganzen Pixeln liegt.

export const ICON_PATHS = {
  "check": "M9 3h1v1h-1zM8 4h1v1h-1zM1 5h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1zM6 6h1v1h-1zM3 7h1v1h-1zM5 7h1v1h-1zM4 8h1v1h-1z",
  "x": "M2 2h1v1h-1zM8 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM5 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM3 7h1v1h-1zM7 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1z",
  "plus": "M5 2h1v1h-1zM5 3h1v1h-1zM5 4h1v1h-1zM2 5h7v1h-7zM5 6h1v1h-1zM5 7h1v1h-1zM5 8h1v1h-1z",
  "minus": "M2 5h7v1h-7z",
  "chevron-right": "M4 2h1v1h-1zM5 3h1v1h-1zM6 4h1v1h-1zM7 5h1v1h-1zM6 6h1v1h-1zM5 7h1v1h-1zM4 8h1v1h-1z",
  "chevron-left": "M6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM4 6h1v1h-1zM5 7h1v1h-1zM6 8h1v1h-1z",
  "chevron-down": "M2 4h1v1h-1zM8 4h1v1h-1zM3 5h1v1h-1zM7 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM5 7h1v1h-1z",
  "chevron-up": "M5 3h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM3 5h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1z",
  "arrow-right": "M6 2h1v1h-1zM7 3h1v1h-1zM8 4h1v1h-1zM1 5h8v1h-8zM8 6h1v1h-1zM7 7h1v1h-1zM6 8h1v1h-1z",
  "arrow-left": "M4 2h1v1h-1zM3 3h1v1h-1zM2 4h1v1h-1zM2 5h8v1h-8zM2 6h1v1h-1zM3 7h1v1h-1zM4 8h1v1h-1z",
  "undo": "M3 2h1v1h-1zM2 3h1v1h-1zM1 4h7v1h-7zM2 5h1v1h-1zM8 5h1v1h-1zM3 6h1v1h-1zM9 6h1v1h-1zM9 7h1v1h-1zM8 8h1v1h-1zM4 9h4v1h-4z",
  "calendar": "M3 1h1v1h-1zM7 1h1v1h-1zM1 2h9v1h-9zM1 3h9v1h-9zM1 4h1v1h-1zM9 4h1v1h-1zM1 5h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM1 6h1v1h-1zM9 6h1v1h-1zM1 7h1v1h-1zM3 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM1 8h1v1h-1zM9 8h1v1h-1zM1 9h9v1h-9z",
  "clock": "M3 1h5v1h-5zM2 2h1v1h-1zM8 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM9 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM1 5h1v1h-1zM5 5h3v1h-3zM9 5h1v1h-1zM1 6h1v1h-1zM9 6h1v1h-1zM1 7h1v1h-1zM9 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM3 9h5v1h-5z",
  "user": "M4 1h3v1h-3zM3 2h1v1h-1zM7 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM4 4h3v1h-3zM3 6h5v1h-5zM2 7h1v1h-1zM8 7h1v1h-1zM1 8h1v1h-1zM9 8h1v1h-1zM1 9h9v1h-9z",
  "users": "M3 1h3v1h-3zM9 1h1v1h-1zM2 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM2 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM3 4h3v1h-3zM8 5h3v1h-3zM2 6h5v1h-5zM10 6h1v1h-1zM1 7h1v1h-1zM7 7h1v1h-1zM10 7h1v1h-1zM0 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM0 9h9v1h-9z",
  "book": "M1 1h3v1h-3zM7 1h3v1h-3zM0 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM10 2h1v1h-1zM0 3h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM0 4h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM0 5h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM0 6h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM0 7h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM1 8h4v1h-4zM6 8h4v1h-4zM5 9h1v1h-1z",
  "grade": "M1 1h7v1h-7zM1 2h1v1h-1zM7 2h2v1h-2zM1 3h1v1h-1zM7 3h1v1h-1zM9 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h4v1h-4zM1 5h1v1h-1zM10 5h1v1h-1zM1 6h1v1h-1zM3 6h5v1h-5zM10 6h1v1h-1zM1 7h1v1h-1zM10 7h1v1h-1zM1 8h1v1h-1zM3 8h4v1h-4zM10 8h1v1h-1zM1 9h10v1h-10z",
  "list": "M1 2h1v1h-1zM3 2h7v1h-7zM1 5h1v1h-1zM3 5h7v1h-7zM1 8h1v1h-1zM3 8h7v1h-7z",
  "grid": "M1 1h2v1h-2zM4 1h2v1h-2zM7 1h2v1h-2zM1 2h2v1h-2zM4 2h2v1h-2zM7 2h2v1h-2zM1 4h2v1h-2zM4 4h2v1h-2zM7 4h2v1h-2zM1 5h2v1h-2zM4 5h2v1h-2zM7 5h2v1h-2zM1 7h2v1h-2zM4 7h2v1h-2zM7 7h2v1h-2zM1 8h2v1h-2zM4 8h2v1h-2zM7 8h2v1h-2z",
  "home": "M5 1h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM2 4h1v1h-1zM8 4h1v1h-1zM1 5h1v1h-1zM9 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM2 7h1v1h-1zM4 7h3v1h-3zM8 7h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM2 9h3v1h-3zM6 9h3v1h-3z",
  "search": "M2 1h4v1h-4zM1 2h1v1h-1zM6 2h1v1h-1zM0 3h1v1h-1zM7 3h1v1h-1zM0 4h1v1h-1zM7 4h1v1h-1zM0 5h1v1h-1zM7 5h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM2 7h4v1h-4zM7 7h1v1h-1zM8 8h1v1h-1zM9 9h1v1h-1z",
  "sliders": "M3 1h1v1h-1zM0 2h7v1h-7zM8 2h3v1h-3zM3 3h1v1h-1zM7 5h1v1h-1zM0 6h3v1h-3zM4 6h7v1h-7zM7 7h1v1h-1z",
  "sun": "M5 1h1v1h-1zM1 2h1v1h-1zM9 2h1v1h-1zM4 3h3v1h-3zM3 4h1v1h-1zM7 4h1v1h-1zM0 5h2v1h-2zM3 5h1v1h-1zM7 5h1v1h-1zM9 5h2v1h-2zM3 6h1v1h-1zM7 6h1v1h-1zM4 7h3v1h-3zM1 8h1v1h-1zM9 8h1v1h-1zM5 9h1v1h-1z",
  "moon": "M4 1h3v1h-3zM3 2h1v1h-1zM6 2h1v1h-1zM2 3h1v1h-1zM5 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM1 7h1v1h-1zM7 7h3v1h-3zM2 8h1v1h-1zM9 8h1v1h-1zM3 9h6v1h-6z",
  "logout": "M1 1h5v1h-5zM1 2h1v1h-1zM5 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM8 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM1 5h1v1h-1zM4 5h7v1h-7zM1 6h1v1h-1zM5 6h1v1h-1zM9 6h1v1h-1zM1 7h1v1h-1zM5 7h1v1h-1zM8 7h1v1h-1zM1 8h1v1h-1zM5 8h1v1h-1zM1 9h5v1h-5z",
  "bell": "M5 1h1v1h-1zM4 2h3v1h-3zM3 3h1v1h-1zM7 3h1v1h-1zM3 4h1v1h-1zM7 4h1v1h-1zM3 5h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM1 7h1v1h-1zM9 7h1v1h-1zM1 8h9v1h-9zM4 9h3v1h-3z",
  "info": "M1 1h9v1h-9zM1 2h1v1h-1zM9 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM9 3h1v1h-1zM1 4h1v1h-1zM9 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM9 5h1v1h-1zM1 6h1v1h-1zM5 6h1v1h-1zM9 6h1v1h-1zM1 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM1 8h1v1h-1zM9 8h1v1h-1zM1 9h9v1h-9z",
  "alert": "M1 1h9v1h-9zM1 2h1v1h-1zM9 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM9 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM9 5h1v1h-1zM1 6h1v1h-1zM9 6h1v1h-1zM1 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM1 8h1v1h-1zM9 8h1v1h-1zM1 9h9v1h-9z",
  "edit": "M7 1h2v1h-2zM6 2h1v1h-1zM9 2h1v1h-1zM5 3h1v1h-1zM8 3h1v1h-1zM4 4h1v1h-1zM7 4h1v1h-1zM3 5h1v1h-1zM6 5h1v1h-1zM2 6h1v1h-1zM5 6h1v1h-1zM1 7h2v1h-2zM4 7h1v1h-1zM1 8h3v1h-3zM1 10h9v1h-9z",
  "download": "M5 1h1v1h-1zM5 2h1v1h-1zM5 3h1v1h-1zM2 4h1v1h-1zM5 4h1v1h-1zM8 4h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM4 6h3v1h-3zM5 7h1v1h-1zM0 8h1v1h-1zM10 8h1v1h-1zM0 9h11v1h-11z",
  "more": "M1 5h2v1h-2zM5 5h2v1h-2zM9 5h2v1h-2zM1 6h2v1h-2zM5 6h2v1h-2zM9 6h2v1h-2z",
  "menu": "M2 2h7v1h-7zM2 5h7v1h-7zM2 8h7v1h-7z",
  "door": "M2 1h7v1h-7zM2 2h1v1h-1zM8 2h1v1h-1zM2 3h1v1h-1zM8 3h1v1h-1zM2 4h1v1h-1zM8 4h1v1h-1zM2 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM1 9h9v1h-9z",
} as const;

export type IconName = keyof typeof ICON_PATHS;

/** Wofür jedes Icon steht. Ein Icon bedeutet überall dasselbe. */
export const ICON_MEANINGS: Record<IconName, string> = {
  "check": "Anwesend, erledigt, gespeichert",
  "x": "Abwesend, schließen, entfernen",
  "plus": "Hinzufügen",
  "minus": "Entfernen, einklappen",
  "chevron-right": "Weiter, Details öffnen",
  "chevron-left": "Zurück (in Leisten)",
  "chevron-down": "Aufklappen, Auswahl",
  "chevron-up": "Zuklappen",
  "arrow-right": "Weiter zum nächsten Schritt",
  "arrow-left": "Zurück zur vorigen Seite",
  "undo": "Rückgängig",
  "calendar": "Datum, Tag, Kalender",
  "clock": "Uhrzeit, Stunde",
  "user": "Eine Person, Profil",
  "users": "Gruppe (SWP1, SWP2)",
  "book": "Fach, Unterricht",
  "grade": "Note, Notenvorschlag",
  "list": "Listenansicht",
  "grid": "Rasteransicht",
  "home": "Heute, Startseite",
  "search": "Suchen",
  "sliders": "Einstellungen",
  "sun": "Heller Modus",
  "moon": "Dunkler Modus",
  "logout": "Abmelden",
  "bell": "Hinweise",
  "info": "Information",
  "alert": "Achtung, Fehler",
  "edit": "Bearbeiten, Note anpassen",
  "download": "Exportieren",
  "more": "Weitere Aktionen",
  "menu": "Menü (mobil)",
  "door": "Raum",
};

export const ICON_NAMES = Object.keys(ICON_PATHS) as IconName[];

/** Logo-Zeichen: neun Kästchen, das letzte ist noch offen. */
export const LOGO_MARK_PATH = "M0 0h3v1h-3zM4 0h3v1h-3zM8 0h3v1h-3zM0 1h3v1h-3zM4 1h3v1h-3zM8 1h3v1h-3zM0 2h3v1h-3zM4 2h3v1h-3zM8 2h3v1h-3zM0 4h3v1h-3zM4 4h3v1h-3zM8 4h3v1h-3zM0 5h3v1h-3zM4 5h3v1h-3zM8 5h3v1h-3zM0 6h3v1h-3zM4 6h3v1h-3zM8 6h3v1h-3zM0 8h3v1h-3zM4 8h3v1h-3zM8 8h3v1h-3zM0 9h3v1h-3zM4 9h3v1h-3zM8 9h1v1h-1zM10 9h1v1h-1zM0 10h3v1h-3zM4 10h3v1h-3zM8 10h3v1h-3z";
