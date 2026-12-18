import * as React from 'react';
import { Icon, Logo, type IconName } from './Icon';
import { Avatar } from './display';
import { cx, moveFocus } from './util';

export interface NavItem {
  label: string;
  href?: string;
  /** Die aktuelle Seite. */
  current?: boolean;
  onClick?: () => void;
  icon?: IconName;
}

export interface UserInfo {
  name: string;
  /** Rolle und Gruppe, z. B. "Lehrerin, SWP" oder "5aWI, SWP1". */
  detail?: string;
  photo?: string;
}

function NavLink({ item, className, children }: { item: NavItem; className: string; children: React.ReactNode }) {
  const current = item.current ? 'page' : undefined;
  if (item.href) {
    return (
      <a className={className} href={item.href} aria-current={current} onClick={item.onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} aria-current={current} onClick={item.onClick}>
      {children}
    </button>
  );
}

/* ---------- Obere Leiste ---------- */

export interface TopBarProps extends React.HTMLAttributes<HTMLElement> {
  /** Hauptbereiche, höchstens fünf. Unter 600 px übernimmt die TabBar. */
  items?: NavItem[];
  user?: UserInfo;
  /** Öffnet das Kontomenü. */
  onUserClick?: () => void;
  /** Weitere Schaltflächen vor dem Avatar, z. B. ThemeToggle. */
  end?: React.ReactNode;
  logoHref?: string;
}

/** Kopfleiste mit Logo, Navigation als Pille in der Mitte und Konto rechts. */
export function TopBar({ items, user, onUserClick, end, logoHref = '/', className, ...rest }: TopBarProps) {
  return (
    <header className={cx('sm-topbar', className)} {...rest}>
      <Logo href={logoHref} />
      {items && items.length > 0 ? (
        <nav className="sm-nav" aria-label="Hauptnavigation">
          {items.map((item) => (
            <NavLink key={item.label} item={item} className="sm-nav__item">
              {item.label}
            </NavLink>
          ))}
        </nav>
      ) : (
        <span />
      )}
      <div className="sm-topbar__end">
        {end}
        {user && (
          <button type="button" className="sm-avatarbtn" aria-label={`Konto: ${user.name}`} aria-haspopup="menu" onClick={onUserClick}>
            <Avatar name={user.name} src={user.photo} size="lg" />
          </button>
        )}
      </div>
    </header>
  );
}

/* ---------- Untere Leiste (Handy) ---------- */

export interface TabBarProps extends React.HTMLAttributes<HTMLElement> {
  /** Drei bis fünf Bereiche, jeder mit Icon. */
  items: Array<NavItem & { icon: IconName }>;
  /** Im Seitenfluss statt fest am unteren Rand, z. B. für Vorschauen. */
  inline?: boolean;
}

/** Navigation am unteren Rand auf dem Handy. Ab 601 px ausgeblendet, dann gilt die TopBar. */
export function TabBar({ items, inline, className, style, ...rest }: TabBarProps) {
  return (
    <nav
      className={cx('sm-tabbar', inline && 'sm-tabbar--static', className)}
      aria-label="Hauptnavigation"
      style={{ ['--n' as string]: items.length, ...style } as React.CSSProperties}
      {...rest}
    >
      {items.map((item) => (
        <NavLink key={item.label} item={item} className="sm-tabbar__item">
          <span className="sm-tabbar__icon">
            <Icon name={item.icon} />
          </span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

/* ---------- Seitenkopf ---------- */

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Benennt den Kontext: Tag, Gruppe oder Person. Keine Begrüßung. */
  title: React.ReactNode;
  meta?: React.ReactNode;
  /** Rechts: Zeitraum-Navigation, Segment-Schalter, eine Hauptaktion. */
  actions?: React.ReactNode;
}

/** Seitentitel in Newsreader mit Metazeile und Aktionen. Eine h1 je Seite. */
export function PageHeader({ title, meta, actions, className, ...rest }: PageHeaderProps) {
  return (
    <div className={cx('sm-pagehead', className)} {...rest}>
      <div className="sm-pagehead__text">
        <h1 className="sm-pagehead__title">{title}</h1>
        {meta && <p className="sm-pagehead__meta">{meta}</p>}
      </div>
      {actions && <div className="sm-pagehead__actions">{actions}</div>}
    </div>
  );
}

/* ---------- Menü ---------- */

export interface MenuItem {
  label: string;
  icon?: IconName;
  href?: string;
  onSelect?: () => void;
  /** Tastenkürzel, rechts angezeigt. */
  shortcut?: string;
}

export interface MenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items: Array<MenuItem | 'separator'>;
  /** Kopf mit Avatar, Name und Rolle, für das Kontomenü. */
  header?: UserInfo;
  /** Beschriftung für Screenreader. */
  label?: string;
  onClose?: () => void;
  /** Ohne Einblend-Animation, z. B. in Vorschauen. */
  still?: boolean;
}

/**
 * Aufklappmenü. Positionieren übernimmt die Seite: Menüs öffnen am Auslöser,
 * transform-origin über die CSS-Variable --origin (Standard: oben rechts).
 */
export function Menu({ items, header, label = 'Menü', onClose, still, className, ...rest }: MenuProps) {
  return (
    <div
      className={cx('sm-menu', still && 'sm-menu--static', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose?.();
          return;
        }
        moveFocus(event, '[role="menuitem"]', 'vertical');
      }}
      {...rest}
    >
      {header && (
        <div className="sm-menu__head">
          <Avatar name={header.name} src={header.photo} size="lg" />
          <div>
            <b className="sm-menu__name">{header.name}</b>
            {header.detail && <span className="sm-menu__detail">{header.detail}</span>}
          </div>
        </div>
      )}
      <div role="menu" aria-label={label}>
        {items.map((item, i) =>
          item === 'separator' ? (
            <div key={`sep-${i}`} className="sm-menu__sep" role="separator" />
          ) : item.href ? (
            <a key={item.label} role="menuitem" className="sm-menu__item" href={item.href} tabIndex={-1} onClick={item.onSelect}>
              {item.icon && <Icon name={item.icon} />}
              {item.label}
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
            </a>
          ) : (
            <button key={item.label} type="button" role="menuitem" className="sm-menu__item" tabIndex={-1} onClick={item.onSelect}>
              {item.icon && <Icon name={item.icon} />}
              {item.label}
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

/* ---------- Dialog ---------- */

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title: React.ReactNode;
  children?: React.ReactNode;
  /** Rechts unten: zuerst die Nebenaktion, zuletzt die Hauptaktion. */
  actions?: React.ReactNode;
  /** Im Seitenfluss statt über der Seite, für Vorschauen. */
  inline?: boolean;
  className?: string;
}

/**
 * Bestätigung vor Schritten, die sich nicht von selbst erklären, z. B. eine Note festlegen.
 * Escape und ein Klick neben den Dialog schließen ihn; der Fokus kehrt zum Auslöser zurück.
 */
export function Dialog({ open, onClose, title, children, actions, inline, className }: DialogProps) {
  const panel = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  React.useEffect(() => {
    if (!open || inline) return;
    const previous = document.activeElement as HTMLElement | null;
    const first = panel.current?.querySelector<HTMLElement>('button, [href], input, select, textarea');
    (first ?? panel.current)?.focus();
    return () => previous?.focus();
  }, [open, inline]);
  if (!open) return null;
  return (
    <div
      className={cx('sm-scrim', inline && 'sm-scrim--static')}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        ref={panel}
        className={cx('sm-dialog', className)}
        role="dialog"
        aria-modal={inline ? undefined : true}
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose?.();
        }}
      >
        <h2 id={titleId} className="sm-dialog__title">
          {title}
        </h2>
        {children && <div className="sm-dialog__body">{children}</div>}
        {actions && <div className="sm-dialog__actions">{actions}</div>}
      </div>
    </div>
  );
}

/* ---------- Seitenrahmen ---------- */

export interface AppShellProps {
  topBar: TopBarProps;
  /** Gleiche Bereiche wie in der TopBar, mit Icons. Erscheint nur unter 600 px. */
  tabBar?: TabBarProps;
  children: React.ReactNode;
  className?: string;
}

/** Rahmen jeder angemeldeten Seite: Sprunglink, TopBar, Hauptbereich, auf dem Handy die TabBar. */
export function AppShell({ topBar, tabBar, children, className }: AppShellProps) {
  return (
    <div className={cx('sm-page', className)}>
      <a className="sm-skip" href="#main">
        Zum Inhalt springen
      </a>
      <TopBar {...topBar} />
      <main id="main" className="sm-main" tabIndex={-1}>
        {children}
      </main>
      {tabBar && <TabBar {...tabBar} />}
    </div>
  );
}
