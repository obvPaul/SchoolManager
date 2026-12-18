import * as React from 'react';
import { Tag } from './display';
import { cx, moveFocus } from './util';

/** Österreichische Notenskala. */
export type Grade = 1 | 2 | 3 | 4 | 5;

export const GRADES: Grade[] = [1, 2, 3, 4, 5];

export const GRADE_WORDS: Record<Grade, string> = {
  1: 'Sehr gut',
  2: 'Gut',
  3: 'Befriedigend',
  4: 'Genügend',
  5: 'Nicht genügend',
};

/* ---------- Notenskala ---------- */

export interface GradeScaleProps {
  /** Vorschlag des Systems: violettes Kästchen. */
  suggested?: Grade;
  /** Festgelegte Note: gefülltes Kästchen in primary. */
  value?: Grade;
  /** Macht die Skala auswählbar (radiogroup), z. B. beim Anpassen der Note. */
  onChange?: (grade: Grade) => void;
  label?: string;
  className?: string;
}

/** Die Noten 1 bis 5 als Kästchen. Zeigt Vorschlag und festgelegte Note nebeneinander. */
export function GradeScale({ suggested, value, onChange, label = 'Note', className }: GradeScaleProps) {
  const stepClass = (g: Grade) =>
    cx('sm-scale__step', value === g ? 'sm-scale__step--final' : suggested === g && value === undefined && 'sm-scale__step--on', suggested === g && value !== undefined && value !== g && 'sm-scale__step--was');
  if (onChange) {
    return (
      <div
        className={cx('sm-scale', className)}
        role="radiogroup"
        aria-label={label}
        onKeyDown={(event) => {
          const el = moveFocus(event, '[role="radio"]');
          const next = Number(el?.getAttribute('data-value'));
          if (next) onChange(next as Grade);
        }}
      >
        {GRADES.map((g) => {
          const selected = (value ?? suggested) === g;
          return (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${g}, ${GRADE_WORDS[g]}${suggested === g ? ' (Vorschlag)' : ''}`}
              tabIndex={selected || (!value && !suggested && g === 1) ? 0 : -1}
              data-value={g}
              className={stepClass(g)}
              onClick={() => onChange(g)}
            >
              {g}
            </button>
          );
        })}
      </div>
    );
  }
  const description = [
    suggested ? `Vorschlag ${suggested}, ${GRADE_WORDS[suggested]}` : '',
    value ? `festgelegt ${value}, ${GRADE_WORDS[value]}` : '',
  ]
    .filter(Boolean)
    .join('; ');
  return (
    <div className={cx('sm-scale', className)} role="img" aria-label={description || label}>
      {GRADES.map((g) => (
        <span key={g} className={stepClass(g)} aria-hidden="true">
          {g}
        </span>
      ))}
    </div>
  );
}

/* ---------- Notenvorschlag ---------- */

export interface GradeBasisItem {
  label: React.ReactNode;
  value: React.ReactNode;
}

export interface GradeSuggestionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Vom System vorgeschlagene Note. */
  suggested: Grade;
  /** Von der Lehrkraft festgelegte Note. Ohne value gilt der Vorschlag als offen. */
  value?: Grade;
  /** Überschrift, z. B. "Notenvorschlag SWP". */
  label?: React.ReactNode;
  /** Woraus der Vorschlag entsteht, z. B. Mitarbeit, Tests, Anwesenheit. */
  basis?: GradeBasisItem[];
  /** Erklärung in einem Satz. */
  note?: React.ReactNode;
  /** Meist "Note festlegen" (primary) und "Anpassen" (secondary). */
  actions?: React.ReactNode;
  /** Macht die Skala auswählbar. */
  onChange?: (grade: Grade) => void;
  /** Kleinere Ziffer für Seitenspalten und das Handy. */
  compact?: boolean;
}

/**
 * Der Notenvorschlag als großes Moment der App: Ziffer in Newsreader, Wort daneben,
 * darunter die Skala 1 bis 5 und die Grundlage. Die Note legt immer die Lehrkraft fest.
 */
export function GradeSuggestion({
  suggested,
  value,
  label = 'Notenvorschlag',
  basis,
  note,
  actions,
  onChange,
  compact,
  className,
  ...rest
}: GradeSuggestionProps) {
  const shown = value ?? suggested;
  return (
    <div className={cx('sm-grade', compact && 'sm-grade--compact', className)} {...rest}>
      <div className="sm-grade__top">
        <span className="sm-grade__label">{label}</span>
        {value !== undefined ? (
          <Tag tone="solid" size="sm">
            Festgelegt
          </Tag>
        ) : (
          <Tag tone="accent" size="sm">
            Vorschlag
          </Tag>
        )}
      </div>
      <div className="sm-grade__main">
        <div className="sm-grade__value">
          <span className="sm-grade__num" aria-hidden="true">
            {shown}
          </span>
          <span className="sm-grade__word">
            <span className="sm-sr">{shown}, </span>
            {GRADE_WORDS[shown]}
          </span>
        </div>
        <GradeScale suggested={suggested} value={value} onChange={onChange} label="Note festlegen" />
      </div>
      {basis && basis.length > 0 && (
        <dl className="sm-grade__basis">
          {basis.map((b, i) => (
            <div key={i}>
              <dt>{b.label}</dt>
              <dd>{b.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="sm-grade__note">{note}</p>}
      {actions && <div className="sm-grade__actions">{actions}</div>}
    </div>
  );
}
