import * as React from 'react';
import { Icon, type IconName } from './Icon';
import { cx, cssVars, initials } from './util';

/* ---------- Tag ---------- */

export type TagTone = 'outline' | 'neutral' | 'present' | 'absent' | 'accent' | 'solid';

export interface TagProps extends React.HTMLAttributes<HTMLElement> {
  /** outline: Kategorie. neutral: Zustand ohne Wertung. present/absent: Anwesenheit. accent: Hinweis wie "Jetzt". solid: festgelegt. */
  tone?: TagTone;
  size?: 'sm' | 'md';
  /** Macht den Tag zu einem Filter-Schalter (button mit aria-pressed). */
  pressed?: boolean;
}

/** Kurzes Etikett. Text immer in Tintenfarbe, Farbe nur in der Fläche, kein Punkt davor. */
export function Tag({ tone = 'outline', size = 'md', pressed, onClick, className, children, ...rest }: TagProps) {
  const classes = cx('sm-tag', tone !== 'outline' && `sm-tag--${tone}`, size === 'sm' && 'sm-tag--sm', className);
  if (onClick || pressed !== undefined) {
    return (
      <button type="button" className={classes} aria-pressed={pressed} onClick={onClick} {...rest}>
        {children}
      </button>
    );
  }
  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}

/* ---------- Avatar ---------- */

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Voller Name. Daraus entstehen die Initialen. */
  name: string;
  /** Foto aus dem Google-Konto, falls vorhanden. */
  src?: string;
  /** sm 24, md 32, lg 40, xl 56 px. */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Markiert die angemeldete Person mit einem violetten Ring. */
  me?: boolean;
}

/** Rundes Bild oder Initialen. Rein dekorativ: der Name steht immer daneben oder im aria-label der Schaltfläche. */
export function Avatar({ name, src, size = 'md', me, className, ...rest }: AvatarProps) {
  return (
    <span
      className={cx('sm-avatar', size !== 'md' && `sm-avatar--${size}`, me && 'sm-avatar--me', className)}
      aria-hidden="true"
      {...rest}
    >
      {src ? <img src={src} alt="" /> : initials(name)}
    </span>
  );
}

/* ---------- Card ---------- */

export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  /** Eine Zeile unter dem Titel, z. B. Datum oder Gruppe. */
  meta?: React.ReactNode;
  /** Rechts im Kopf: Zahl, Tag oder kleine Aktion. */
  aside?: React.ReactNode;
  /** Fußzeile mit Trennlinie. */
  footer?: React.ReactNode;
  /** Großer Titel (24 px, Geist Medium) für die Hauptkarte einer Seite. */
  serifTitle?: boolean;
  /** sunken: vertiefte Fläche ohne Rahmen, für Nebeninformationen. */
  variant?: 'surface' | 'sunken';
  /** Ohne Innenabstand, wenn Listen oder Tabellen bis an den Rand laufen. */
  flush?: boolean;
  as?: 'section' | 'div' | 'article' | 'aside';
  headingLevel?: 2 | 3 | 4;
}

/** Fläche für eine zusammengehörige Einheit. Keine Karte in der Karte. */
export function Card({
  title,
  meta,
  aside,
  footer,
  serifTitle,
  variant = 'surface',
  flush,
  as: Root = 'section',
  headingLevel = 2,
  className,
  children,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  return (
    <Root className={cx('sm-card', variant === 'sunken' && 'sm-card--sunken', flush && 'sm-card--flush', className)} {...rest}>
      {(title || aside) && (
        <div className="sm-card__head">
          <div>
            {title && <Heading className={cx('sm-card__title', serifTitle && 'sm-card__title--serif')}>{title}</Heading>}
            {meta && <p className="sm-card__meta">{meta}</p>}
          </div>
          {aside && <div className="sm-card__aside">{aside}</div>}
        </div>
      )}
      {children}
      {footer && <div className="sm-card__foot">{footer}</div>}
    </Root>
  );
}

/* ---------- Kennzahlen ---------- */

export interface StatItem {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Klein hinter der Zahl, z. B. "%" oder "von 38". */
  unit?: React.ReactNode;
  /** Vergleich oder Erklärung, z. B. "2 mehr als im Oktober". */
  note?: React.ReactNode;
}

export interface StatGroupProps extends React.HTMLAttributes<HTMLDListElement> {
  items: StatItem[];
  /** Spalten ab 700 px Breite. Standard: Anzahl der Einträge. */
  columns?: number;
}

/** Kennzahlen in verbundenen Zellen. Jede Zahl braucht eine Beschriftung und, wenn sie sich ändert, einen Vergleich. */
export function StatGroup({ items, columns, className, style, ...rest }: StatGroupProps) {
  return (
    <dl className={cx('sm-cells', className)} style={{ ...cssVars({ '--cols': columns ?? items.length }), ...style }} {...rest}>
      {items.map((item, index) => (
        <div key={index} className="sm-cell sm-stat">
          <dt className="sm-stat__label">{item.label}</dt>
          <dd className="sm-stat__value">
            {item.value}
            {item.unit && <small>{item.unit}</small>}
          </dd>
          {item.note && <dd className="sm-stat__note">{item.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

/* ---------- Liste ---------- */

export type ListProps = React.HTMLAttributes<HTMLUListElement>;

/** Liste aus Zeilen mit Trennlinien. Enthält ListRow-Elemente. */
export function List({ className, ...rest }: ListProps) {
  return <ul className={cx('sm-rows', className)} {...rest} />;
}

export interface ListRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title' | 'onClick'> {
  title: React.ReactNode;
  meta?: React.ReactNode;
  /** Links: Avatar oder Icon. */
  leading?: React.ReactNode;
  /** Rechts: Zahl, Tag oder ein Bedienelement. */
  trailing?: React.ReactNode;
  /** absent: Zeile mit zarter Mauve-Fläche, z. B. für abwesende Personen. */
  tone?: 'default' | 'absent';
  /** Ohne seitlichen Innenabstand, wenn die Liste in einer Karte mit Abstand sitzt. */
  inset?: boolean;
  /** Ganze Zeile als Link. */
  href?: string;
  /** Ganze Zeile als Schaltfläche. Nicht zusammen mit Bedienelementen in trailing verwenden. */
  onClick?: () => void;
}

/** Eine Zeile mit Titel, Metazeile und optionalen Elementen links und rechts. */
export function ListRow({ title, meta, leading, trailing, tone = 'default', inset, href, onClick, className, ...rest }: ListRowProps) {
  const interactive = Boolean(href || onClick);
  const titleNode = href ? (
    <a className="sm-row__link" href={href}>
      {title}
    </a>
  ) : onClick ? (
    <button type="button" className="sm-row__link" onClick={onClick}>
      {title}
    </button>
  ) : (
    title
  );
  return (
    <li
      className={cx('sm-row', tone === 'absent' && 'sm-row--absent', inset && 'sm-row--inset', interactive && 'sm-row--interactive', className)}
      {...rest}
    >
      {leading}
      <div className="sm-row__main">
        <span className="sm-row__title">{titleNode}</span>
        {meta && <span className="sm-row__meta">{meta}</span>}
      </div>
      {(trailing || interactive) && (
        <div className="sm-row__trail">
          {trailing}
          {interactive && <Icon name="chevron-right" className="sm-row__chev" />}
        </div>
      )}
    </li>
  );
}

/* ---------- Meter ---------- */

export interface MeterSegment {
  tone: 'present' | 'absent' | 'neutral';
  value: number;
  /** Für Screenreader und Legende, z. B. "Anwesend". */
  label: string;
}

export interface MeterProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  /** Wert rechts oben, z. B. "94 %". */
  value?: React.ReactNode;
  segments: MeterSegment[];
  /** Gesamtmenge. Standard: Summe der Segmente. Der Rest bleibt leer (z. B. noch nicht erfasst). */
  total?: number;
  note?: React.ReactNode;
  slim?: boolean;
}

/** Gestapelter Balken für Anteile, z. B. anwesend, abwesend und offen. */
export function Meter({ label, value, segments, total, note, slim, className, ...rest }: MeterProps) {
  const sum = total ?? segments.reduce((acc, s) => acc + s.value, 0);
  const summary = segments.map((s) => `${s.label}: ${s.value}`).join(', ');
  return (
    <div className={cx('sm-meter', slim && 'sm-meter--slim', className)} {...rest}>
      <div className="sm-meter__top">
        <span className="sm-meter__label">{label}</span>
        {value && <span className="sm-meter__value">{value}</span>}
      </div>
      <div className="sm-meter__bar" role="img" aria-label={total ? `${summary}, von ${total}` : summary}>
        {segments.map((s, i) =>
          s.value > 0 ? (
            <span key={i} className={`sm-meter__seg sm-meter__seg--${s.tone}`} style={{ width: `${(s.value / Math.max(sum, 1)) * 100}%` }} />
          ) : null,
        )}
      </div>
      {note && <div className="sm-meter__note">{note}</div>}
    </div>
  );
}

/* ---------- Hinweis ---------- */

export interface NoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** neutral: Information. attention: braucht eine Handlung (violett). present: Bestätigung (blau). */
  tone?: 'neutral' | 'attention' | 'present';
  title?: React.ReactNode;
  icon?: IconName;
  /** Kleine Aktion rechts, meist ein ghost-Button. */
  action?: React.ReactNode;
}

const NOTICE_ICON: Record<NonNullable<NoticeProps['tone']>, IconName> = { neutral: 'info', attention: 'alert', present: 'check' };

/** Hinweis im Seitenfluss. Für Meldungen, die verschwinden dürfen, Toast verwenden. */
export function Notice({ tone = 'neutral', title, icon, action, className, children, ...rest }: NoticeProps) {
  return (
    <div className={cx('sm-notice', tone !== 'neutral' && `sm-notice--${tone}`, className)} {...rest}>
      <Icon name={icon ?? NOTICE_ICON[tone]} />
      <div className="sm-notice__body">
        {title && <div className="sm-notice__title">{title}</div>}
        {children}
      </div>
      {action && <div className="sm-notice__action">{action}</div>}
    </div>
  );
}

/* ---------- Toast ---------- */

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: IconName;
  /** Z. B. "Rückgängig". */
  actionLabel?: string;
  onAction?: () => void;
}

/** Kurze Rückmeldung nach einer Aktion, unten mittig. Höchstens eine Aktion. */
export function Toast({ icon = 'check', actionLabel, onAction, className, children, ...rest }: ToastProps) {
  return (
    <div className={cx('sm-toast', className)} {...rest}>
      <Icon name={icon} />
      <span>{children}</span>
      {actionLabel && (
        <button type="button" className="sm-toast__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/** Feste Position für Toasts. Liest Änderungen höflich vor (aria-live). */
export function ToastRegion({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('sm-toast-region', className)} role="status" aria-live="polite" {...rest} />;
}

/* ---------- Leerer Zustand ---------- */

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: IconName;
  title: React.ReactNode;
  text?: React.ReactNode;
  action?: React.ReactNode;
}

/** Was eine Ansicht zeigt, bevor es Inhalt gibt: was fehlt und was als Nächstes zu tun ist. */
export function EmptyState({ icon = 'calendar', title, text, action, className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx('sm-empty', className)} {...rest}>
      <div className="sm-empty__icon">
        <Icon name={icon} size={44} />
      </div>
      <h3 className="sm-empty__title">{title}</h3>
      {text && <p className="sm-empty__text">{text}</p>}
      {action && <div className="sm-empty__action">{action}</div>}
    </div>
  );
}

/* ---------- Skeleton ---------- */

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  shape?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
}

/** Platzhalter beim Laden. Hält das Layout, damit nichts springt. */
export function Skeleton({ shape = 'text', width, height, className, style, ...rest }: SkeletonProps) {
  return (
    <span
      className={cx('sm-skel', shape !== 'rect' && `sm-skel--${shape}`, className)}
      style={{ width, height, ...style }}
      aria-hidden="true"
      {...rest}
    />
  );
}

/* ---------- Tabelle ---------- */

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  /** Inhalt der Zelle. Standard: row[key]. */
  cell?: (row: T) => React.ReactNode;
  /** Rechtsbündig mit Tabellenziffern. */
  numeric?: boolean;
  /** Spalte so schmal wie ihr Inhalt. */
  tight?: boolean;
  sortable?: boolean;
  /** Beschriftung in der gestapelten Handy-Ansicht. Standard: header, wenn es ein Text ist. */
  label?: string;
}

export interface DataTableProps<T> extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children'> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Für Screenreader, wird nicht angezeigt. */
  caption?: string;
  /** Unter 600 px jede Zeile als Block mit Beschriftungen. */
  stack?: boolean;
  sort?: { key: string; direction: 'ascending' | 'descending' };
  onSort?: (key: string) => void;
}

/** Tabelle für Listen mit mehreren Werten pro Person, z. B. Notenvorschläge einer Gruppe. */
export function DataTable<T>({ columns, rows, rowKey, caption, stack, sort, onSort, className, ...rest }: DataTableProps<T>) {
  return (
    <div className="sm-tablewrap">
      <table className={cx('sm-table', stack && 'sm-table--stack', className)} {...rest}>
        {caption && <caption className="sm-sr">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => {
              const sorted = sort?.key === col.key ? sort.direction : undefined;
              return (
                <th key={col.key} scope="col" className={cx(col.numeric && 'is-num', col.tight && 'is-tight')} aria-sort={sorted}>
                  {col.sortable && onSort ? (
                    <button type="button" onClick={() => onSort(col.key)}>
                      {col.header}
                      <Icon name={sorted === 'descending' ? 'chevron-down' : 'chevron-up'} className={sorted ? undefined : 'sm-table__sorthint'} />
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cx(col.numeric && 'is-num', col.tight && 'is-tight')}
                  data-label={col.label ?? (typeof col.header === 'string' ? col.header : undefined)}
                >
                  {col.cell ? col.cell(row) : String((row as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
