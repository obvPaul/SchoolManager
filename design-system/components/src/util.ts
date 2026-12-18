import * as React from 'react';

/** Verbindet Klassennamen und lässt leere Werte weg. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Initialen aus einem Namen: "Lena Bauer" wird "LB", "Can Yılmaz" wird "CY". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const first = words[0].charAt(0);
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : '';
  return (first + last).toUpperCase();
}

/** CSS-Variable als Style-Objekt, z. B. cssVars({ '--cols': 3 }). */
export function cssVars(vars: Record<`--${string}`, string | number>): React.CSSProperties {
  return vars as unknown as React.CSSProperties;
}

/**
 * Setzt eine Klasse für die Dauer einer CSS-Animation, wenn sich der Auslöser ändert.
 * Beim ersten Rendern passiert nichts, damit Seiten nicht beim Laden wackeln.
 */
export function useOneShot(trigger: unknown): { active: boolean; onAnimationEnd: () => void } {
  const [active, setActive] = React.useState(false);
  const previous = React.useRef(trigger);
  React.useEffect(() => {
    if (trigger && trigger !== previous.current) setActive(true);
    previous.current = trigger;
  }, [trigger]);
  return { active, onAnimationEnd: () => setActive(false) };
}

/** Pfeiltasten-Navigation für Gruppen mit einem aktiven Element (radiogroup, tablist, menu). */
export function moveFocus(
  event: React.KeyboardEvent<HTMLElement>,
  selector: string,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
): HTMLElement | null {
  const next = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
  const prev = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  if (![next, prev, 'Home', 'End'].includes(event.key)) return null;
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true',
  );
  if (items.length === 0) return null;
  const current = items.indexOf(document.activeElement as HTMLElement);
  let index = current;
  if (event.key === next) index = current < 0 ? 0 : (current + 1) % items.length;
  if (event.key === prev) index = current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length;
  if (event.key === 'Home') index = 0;
  if (event.key === 'End') index = items.length - 1;
  event.preventDefault();
  items[index].focus();
  return items[index];
}
