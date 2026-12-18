import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router';

/**
 * Die Komponenten aus @/ui rendern Links als normales <a href>. Dieser Handler fängt Klicks
 * auf interne Links ab und navigiert über den Router, ohne die Seite neu zu laden.
 */
export function useLinkNavigation() {
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest('a');
    if (!link || link.target || link.origin !== window.location.origin) return;
    event.preventDefault();
    void navigate(`${link.pathname}${link.search}${link.hash}`);
  };
}
