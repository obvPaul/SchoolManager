import type { Role } from '@shared/auth';
import type { IconName, NavItem } from '@/ui';

type Area = { label: string; path: string; icon: IconName; roles: Role[] };

const areas: Area[] = [
  { label: 'Fächer', path: '/subjects', icon: 'book', roles: ['student', 'teacher'] },
  { label: 'Termine', path: '/appointments', icon: 'calendar', roles: ['student', 'teacher'] },
  { label: 'Noten', path: '/grades', icon: 'grade', roles: ['student'] },
];

/** Themenpools gehören zu einem Fach, deshalb bleibt dort „Fächer“ markiert. */
function isCurrent(area: Area, pathname: string): boolean {
  if (area.path === '/subjects' && pathname.startsWith('/pools')) return true;
  return pathname === area.path || pathname.startsWith(`${area.path}/`);
}

export function navigationFor(role: Role, pathname: string): Array<NavItem & { icon: IconName }> {
  return areas
    .filter((area) => area.roles.includes(role))
    .map((area) => ({
      label: area.label,
      href: area.path,
      icon: area.icon,
      current: isCurrent(area, pathname),
    }));
}
