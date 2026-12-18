import { useState } from 'react';
import { applyTheme, type Theme } from '@/ui';

const storageKey = 'schoolmanager.theme';

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

/** Gespeicherte Wahl, sonst die Einstellung des Systems. */
export function readTheme(): Theme {
  const stored = localStorage.getItem(storageKey);
  if (isTheme(stored)) return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(storageKey, theme);
  applyTheme(theme);
}

/** Für den ThemeToggle: `<ThemeToggle theme={theme} onChange={setTheme} />` */
export function useTheme(): [Theme, (theme: Theme) => void] {
  const [theme, setTheme] = useState<Theme>(readTheme);

  function changeTheme(next: Theme) {
    saveTheme(next);
    setTheme(next);
  }

  return [theme, changeTheme];
}
