import * as React from 'react';
import { Icon } from './Icon';
import { Button, IconButton } from './actions';
import { Avatar } from './display';
import { cx, cssVars, moveFocus, useOneShot } from './util';

export type Attendance = 'present' | 'absent';

const percent = (value: number) => `${Math.round(value)} %`;

/* ---------- Anwesenheits-Umschalter ---------- */

export interface AttendanceToggleProps {
  /** null oder undefined: noch nicht erfasst. */
  value?: Attendance | null;
  onChange?: (value: Attendance) => void;
  /** Name der Person, für die Beschriftung der Gruppe ("Anwesenheit Lena Bauer"). */
  student: string;
  /** Nur Icons, für schmale Listen und das Handy. */
  compact?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * Anwesend oder abwesend für eine Person in einer Stunde. Anwesend bleibt leise,
 * abwesend wird mit einer Mauve-Fläche betont, weil Abwesenheiten zählen.
 */
export function AttendanceToggle({ value, onChange, student, compact, disabled, className }: AttendanceToggleProps) {
  const options: { value: Attendance; label: string; icon: 'check' | 'x' }[] = [
    { value: 'present', label: 'Anwesend', icon: 'check' },
    { value: 'absent', label: 'Abwesend', icon: 'x' },
  ];
  return (
    <div
      className={cx('sm-att', compact && 'sm-att--compact', className)}
      role="radiogroup"
      aria-label={`Anwesenheit ${student}`}
      aria-disabled={disabled || undefined}
      onKeyDown={(event) => {
        const el = moveFocus(event, '[role="radio"]');
        const next = el?.getAttribute('data-value') as Attendance | null;
        if (next) onChange?.(next);
      }}
    >
      {options.map((o, i) => {
        const selected = value === o.value;
        const focusable = selected || (!value && i === 0);
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={compact ? o.label : undefined}
            title={compact ? o.label : undefined}
            tabIndex={focusable ? 0 : -1}
            disabled={disabled}
            data-value={o.value}
            className={`sm-att__opt sm-att__opt--${o.value}`}
            onClick={() => onChange?.(o.value)}
          >
            <Icon name={o.icon} />
            {!compact && o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Anwesenheitsliste ---------- */

export interface AttendanceStudent {
  id: string;
  name: string;
  /** Zweite Zeile, z. B. "2 Fehlstunden im Semester". */
  meta?: React.ReactNode;
  photo?: string;
}

export interface AttendanceListProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'title'> {
  /** Stunde und Gruppe, z. B. "4. Stunde, SWP2". */
  title: React.ReactNode;
  /** Datum, Uhrzeit, Raum. */
  meta?: React.ReactNode;
  students: AttendanceStudent[];
  /** Erfasster Stand je Person (id). Fehlende Einträge gelten als offen. */
  value: Record<string, Attendance | null | undefined>;
  onChange?: (studentId: string, value: Attendance) => void;
  /** Setzt alle offenen Einträge auf anwesend. */
  onMarkAllPresent?: () => void;
  /** Speicherstand. Gespeichert wird automatisch, es gibt keinen Speichern-Button. */
  status?: 'idle' | 'saving' | 'saved';
  /** Uhrzeit der letzten Speicherung, z. B. "10:52". */
  savedAt?: string;
  compact?: boolean;
}

/** Die Hauptansicht für Lehrer: eine Stunde, alle Personen der Gruppe, je ein Umschalter. */
export function AttendanceList({
  title,
  meta,
  students,
  value,
  onChange,
  onMarkAllPresent,
  status = 'idle',
  savedAt,
  compact,
  className,
  ...rest
}: AttendanceListProps) {
  const present = students.filter((s) => value[s.id] === 'present').length;
  const open = students.filter((s) => !value[s.id]).length;
  const pulse = useOneShot(present);
  return (
    <section className={cx('sm-card sm-card--flush sm-attlist', className)} {...rest}>
      <div className="sm-card__head">
        <div>
          <h2 className="sm-card__title sm-card__title--serif">{title}</h2>
          {meta && <p className="sm-card__meta">{meta}</p>}
        </div>
        <div className="sm-attlist__count" aria-live="polite">
          <b className={pulse.active ? 'sm-pulse' : undefined} onAnimationEnd={pulse.onAnimationEnd}>
            {present}
          </b>
          <span>
            Von {students.length} anwesend{open > 0 && `, ${open} offen`}
          </span>
        </div>
      </div>
      <ul className="sm-rows">
        {students.map((s) => {
          const v = value[s.id] ?? null;
          return (
            <li key={s.id} className={cx('sm-row', v === 'absent' && 'sm-row--absent')}>
              <Avatar name={s.name} src={s.photo} />
              <div className="sm-row__main">
                <span className="sm-row__title">{s.name}</span>
                {s.meta && <span className="sm-row__meta">{s.meta}</span>}
              </div>
              <div className="sm-row__trail">
                <AttendanceToggle student={s.name} value={v} compact={compact} onChange={(next) => onChange?.(s.id, next)} />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="sm-card__foot">
        {onMarkAllPresent ? (
          <Button variant="ghost" size="sm" icon="check" onClick={onMarkAllPresent} disabled={open === 0}>
            Offene auf anwesend setzen
          </Button>
        ) : (
          <span />
        )}
        <span className={cx('sm-attlist__status', status === 'saving' && 'sm-attlist__status--saving')} role="status">
          {status === 'saving' && (
            <>
              <span className="sm-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Speichert
            </>
          )}
          {status === 'saved' && (
            <>
              <Icon name="check" />
              {savedAt ? `Gespeichert um ${savedAt}` : 'Gespeichert'}
            </>
          )}
        </span>
      </div>
    </section>
  );
}

/* ---------- Anwesenheitsraster ---------- */

export interface GridLesson {
  id: string;
  /** Für Tooltip und Screenreader, z. B. "Di 8. Sep, 2. Stunde". */
  label: string;
}

export interface GridWeek {
  id: string;
  /** Z. B. "KW 37". */
  label: string;
  /** Überschrift über der ersten Woche eines Monats, z. B. "Sep". */
  heading?: string;
  lessons: GridLesson[];
}

export interface GridStudent {
  id: string;
  name: string;
}

export interface AttendanceGridProps extends React.HTMLAttributes<HTMLDivElement> {
  students: GridStudent[];
  weeks: GridWeek[];
  /** marks[studentId][lessonId]. Fehlt ein Eintrag, ist die Stunde offen (noch nicht erfasst oder in der Zukunft). */
  marks: Record<string, Record<string, Attendance | undefined>>;
  /** Hebt die aktuelle Stunde mit violettem Rahmen hervor. */
  currentLessonId?: string;
  /** Macht Zellen zu Schaltflächen, z. B. um einen Eintrag zu korrigieren. */
  onCellClick?: (studentId: string, lessonId: string) => void;
  /** sm 12 px, md 16 px, lg 20 px je Kästchen. */
  size?: 'sm' | 'md' | 'lg';
  /** Anteile darunter werden in der Prozentspalte betont. Standard 85. */
  lowBelow?: number;
  legend?: boolean;
  /** Überschrift der ersten Spalte. Standard "Name"; für Schüler z. B. "Gruppe". */
  rowHeader?: string;
  /** Legende für currentLessonId. Standard "Aktuelle Stunde"; für Schüler z. B. "Nächste Stunde". */
  currentLabel?: string;
}

/** Semesterübersicht: eine Zeile je Person, ein Kästchen je Stunde, rechts der Anteil anwesend. */
export function AttendanceGrid({
  students,
  weeks,
  marks,
  currentLessonId,
  onCellClick,
  size = 'md',
  lowBelow = 85,
  legend = true,
  rowHeader = 'Name',
  currentLabel = 'Aktuelle Stunde',
  className,
  ...rest
}: AttendanceGridProps) {
  return (
    <div className={cx('sm-agrid', size !== 'md' && `sm-agrid--${size}`, className)} {...rest}>
      <div className="sm-agrid__scroll">
        <div className="sm-agrid__table">
          <div className="sm-agrid__row sm-agrid__head" aria-hidden="true">
            <span className="sm-agrid__name">{rowHeader}</span>
            <span className="sm-agrid__cells">
              {weeks.map((w) => (
                <span key={w.id} className="sm-agrid__weeklabel" style={cssVars({ '--n': Math.max(w.lessons.length, 1) })}>
                  {w.heading}
                </span>
              ))}
            </span>
            <span className="sm-agrid__pct">Anwesend</span>
          </div>
          {students.map((s) => {
            const row = marks[s.id] ?? {};
            let present = 0;
            let recorded = 0;
            weeks.forEach((w) =>
              w.lessons.forEach((l) => {
                if (row[l.id]) recorded += 1;
                if (row[l.id] === 'present') present += 1;
              }),
            );
            const share = recorded ? (present / recorded) * 100 : 0;
            return (
              <div key={s.id} className="sm-agrid__row">
                <span className="sm-agrid__name">
                  {s.name}
                  <span className="sm-sr">
                    , {present} von {recorded} erfassten Stunden anwesend
                  </span>
                </span>
                <span className="sm-agrid__cells" aria-hidden={onCellClick ? undefined : true}>
                  {weeks.map((w) => (
                    <span key={w.id} className="sm-agrid__week">
                      {w.lessons.map((l) => {
                        const mark = row[l.id];
                        const word = mark === 'present' ? 'anwesend' : mark === 'absent' ? 'abwesend' : 'offen';
                        const classes = cx('sm-cellmark', mark && `sm-cellmark--${mark}`, l.id === currentLessonId && 'sm-cellmark--now');
                        const tip = `${s.name}, ${l.label}: ${word}`;
                        return onCellClick ? (
                          <button key={l.id} type="button" className={classes} aria-label={tip} title={tip} onClick={() => onCellClick(s.id, l.id)} />
                        ) : (
                          <span key={l.id} className={classes} title={tip} />
                        );
                      })}
                    </span>
                  ))}
                </span>
                <span className={cx('sm-agrid__pct', recorded > 0 && share < lowBelow && 'sm-agrid__pct--low')} aria-hidden="true">
                  {recorded ? percent(share) : '–'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {legend && (
        <div className="sm-agrid__legend" aria-hidden="true">
          <span>
            <i className="sm-cellmark sm-cellmark--present" />
            Anwesend
          </span>
          <span>
            <i className="sm-cellmark sm-cellmark--absent" />
            Abwesend
          </span>
          <span>
            <i className="sm-cellmark" />
            Offen
          </span>
          {currentLessonId && (
            <span>
              <i className="sm-cellmark sm-cellmark--now" />
              {currentLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Stundenleiste ---------- */

export interface LessonItem {
  id: string;
  /** Unterrichtsstunde im Tagesplan: 1, 2, 3 … */
  period: number;
  /** Z. B. "09:55–10:45". */
  time: string;
  /** Gruppe oder Fach, z. B. "5aWI SWP2". Ohne title ist die Stunde frei. */
  title?: string;
  room?: string;
  /** Anwesenheit für diese Stunde ist erfasst. */
  recorded?: boolean;
  /** Die Stunde läuft gerade. */
  now?: boolean;
}

export interface LessonStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  lessons: LessonItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Beschreibt die Leiste für Screenreader. */
  label?: string;
}

/** Die Stunden eines Tages nebeneinander. Die laufende Stunde trägt "Jetzt", erfasste Stunden ein Häkchen. */
export function LessonStrip({ lessons, selectedId, onSelect, label = 'Stunden heute', className, ...rest }: LessonStripProps) {
  return (
    <div className={cx('sm-strip', className)} role="group" aria-label={label} {...rest}>
      {lessons.map((l) => {
        const time = (
          <span className="sm-lesson__time">
            {l.period}. Stunde · {l.time}
          </span>
        );
        if (!l.title) {
          return (
            <div key={l.id} className="sm-lesson sm-lesson--free">
              {time}
              <span className="sm-lesson__what">Frei</span>
            </div>
          );
        }
        return (
          <button
            key={l.id}
            type="button"
            className={cx('sm-lesson', l.now && 'sm-lesson--now')}
            aria-pressed={selectedId === l.id}
            aria-current={l.now ? 'time' : undefined}
            onClick={() => onSelect?.(l.id)}
          >
            {time}
            <span className="sm-lesson__what">
              {l.title}
              {l.recorded && <Icon name="check" label="Erfasst" />}
            </span>
            {l.room && <span className="sm-lesson__room">{l.room}</span>}
            {l.now && <span className="sm-lesson__now">Jetzt</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Zeitraum-Navigation ---------- */

export interface PeriodNavProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Z. B. "KW 49". */
  label: React.ReactNode;
  /** Z. B. "30. Nov – 4. Dez". */
  sublabel?: React.ReactNode;
  onPrevious?: () => void;
  onNext?: () => void;
  previousLabel?: string;
  nextLabel?: string;
}

/** Blättern zwischen Tagen, Wochen oder Monaten. */
export function PeriodNav({
  label,
  sublabel,
  onPrevious,
  onNext,
  previousLabel = 'Vorige Woche',
  nextLabel = 'Nächste Woche',
  className,
  ...rest
}: PeriodNavProps) {
  return (
    <div className={cx('sm-period', className)} {...rest}>
      <IconButton icon="chevron-left" label={previousLabel} variant="outline" onClick={onPrevious} disabled={!onPrevious} />
      <div className="sm-period__label" aria-live="polite">
        {label}
        {sublabel && <small>{sublabel}</small>}
      </div>
      <IconButton icon="chevron-right" label={nextLabel} variant="outline" onClick={onNext} disabled={!onNext} />
    </div>
  );
}
