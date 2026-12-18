import { useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import type { Role } from '@shared/auth';
import { useAuth } from '@/features/auth/useAuth';
import { NotificationBell } from '@/features/notifications/NotificationBell';
import { useTheme } from '@/lib/theme';
import { AppShell, Menu, ThemeToggle } from '@/ui';
import { navigationFor } from './navigation';
import { useLinkNavigation } from './useLinkNavigation';
import './layout.css';

const roleLabels: Record<Role, string> = { teacher: 'Lehrer', student: 'Schüler' };

/** Rahmen aller Seiten nach der Anmeldung: Kopfleiste, Kontomenü und Inhalt. */
export function AppLayout() {
  const { profile, role, logout } = useAuth();
  const { pathname } = useLocation();
  const [theme, setTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLinkClick = useLinkNavigation();

  if (!profile || !role) return null;

  const name = profile.fullName ?? profile.email ?? 'Konto';
  const items = navigationFor(role, pathname);

  return (
    <div onClick={handleLinkClick}>
      <AppShell
        topBar={{
          items,
          user: { name, detail: roleLabels[role] },
          onUserClick: () => setMenuOpen((open) => !open),
          end: (
            <>
              <NotificationBell />
              <ThemeToggle theme={theme} onChange={setTheme} />
            </>
          ),
        }}
        tabBar={{ items }}
      >
        <Outlet />
      </AppShell>
      {menuOpen && (
        <Menu
          className="app-account-menu"
          label="Konto"
          header={{ name, detail: roleLabels[role] }}
          items={[{ label: 'Abmelden', icon: 'logout', onSelect: () => void logout() }]}
          onClose={() => setMenuOpen(false)}
        />
      )}
    </div>
  );
}
