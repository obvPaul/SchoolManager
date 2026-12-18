import * as React from 'react';
import { Icon, type IconName } from './Icon';
import { cx, moveFocus, useOneShot } from './util';

/* ---------- Gemeinsamer Feldrahmen ---------- */

interface FieldFrameProps {
  id: string;
  label: React.ReactNode;
  optional?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

function FieldFrame({ id, label, optional, hint, error, className, children }: FieldFrameProps) {
  const shake = useOneShot(error);
  return (
    <div className={cx('sm-field', shake.active && 'sm-shake', className)} onAnimationEnd={shake.onAnimationEnd}>
      <label className="sm-field__label" htmlFor={id}>
        {label}
        {optional && <small>optional</small>}
      </label>
      {children}
      {error ? (
        <div className="sm-field__msg" id={`${id}-msg`}>
          <Icon name="alert" />
          <span>{error}</span>
        </div>
      ) : (
        hint && (
          <div className="sm-field__hint" id={`${id}-msg`}>
            {hint}
          </div>
        )
      )}
    </div>
  );
}

/* ---------- Textfeld ---------- */

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Sichtbare Beschriftung über dem Feld. Ein Platzhalter ersetzt sie nie. */
  label: React.ReactNode;
  /** Hilfetext unter dem Feld. */
  hint?: React.ReactNode;
  /** Fehlermeldung unter dem Feld. Ersetzt den Hilfetext, färbt den Rahmen violett und schüttelt das Feld kurz. */
  error?: React.ReactNode;
  /** Zeigt "optional" neben der Beschriftung. Pflichtfelder bleiben unmarkiert. */
  optional?: boolean;
  /** Icon links im Feld, z. B. search. */
  icon?: IconName;
  size?: 'md' | 'lg';
}

/** Einzeiliges Eingabefeld mit Beschriftung, Hilfetext und Fehlermeldung. */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, optional, icon, size = 'md', id, className, ...rest },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <FieldFrame id={inputId} label={label} optional={optional} hint={hint} error={error} className={className}>
      <div className={cx('sm-inputwrap', icon && 'sm-inputwrap--icon')}>
        {icon && <Icon name={icon} />}
        <input
          ref={ref}
          id={inputId}
          className={cx('sm-input', size === 'lg' && 'sm-input--lg')}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${inputId}-msg` : undefined}
          {...rest}
        />
      </div>
    </FieldFrame>
  );
});

/* ---------- Auswahl ---------- */

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: React.ReactNode;
  options: SelectOption[];
  hint?: React.ReactNode;
  error?: React.ReactNode;
  optional?: boolean;
  /** Erste, nicht wählbare Zeile, z. B. "Gruppe wählen". */
  placeholder?: string;
  size?: 'md' | 'lg';
}

/** Native Auswahlliste im Stil der Textfelder. Für 2 bis 4 Optionen besser SegmentedControl. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, hint, error, optional, placeholder, size = 'md', id, className, ...rest },
  ref,
) {
  const autoId = React.useId();
  const selectId = id ?? autoId;
  return (
    <FieldFrame id={selectId} label={label} optional={optional} hint={hint} error={error} className={className}>
      <div className="sm-inputwrap sm-inputwrap--end">
        <select
          ref={ref}
          id={selectId}
          className={cx('sm-input', size === 'lg' && 'sm-input--lg')}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${selectId}-msg` : undefined}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" className="sm-icon--end" />
      </div>
    </FieldFrame>
  );
});

/* ---------- Checkbox ---------- */

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
}

/** Ankreuzfeld als Kästchen. Für Ein/Aus mit sofortiger Wirkung Switch verwenden. */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, className, ...rest }, ref) {
  return (
    <label className={cx('sm-check', className)}>
      <input ref={ref} type="checkbox" {...rest} />
      <span className="sm-check__box" aria-hidden="true">
        <Icon name="check" />
      </span>
      <span>{label}</span>
    </label>
  );
});

/* ---------- Schalter ---------- */

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label: React.ReactNode;
}

/** Ein/Aus-Schalter mit sofortiger Wirkung. Der Griff ist ein Kästchen, kein Kreis. */
export function Switch({ checked, onChange, label, className, onClick, ...rest }: SwitchProps) {
  return (
    <label className={cx('sm-switch', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) onChange?.(!checked);
        }}
        {...rest}
      />
      <span>{label}</span>
    </label>
  );
}

/* ---------- Segment-Schalter ---------- */

export interface SegmentOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: IconName;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Beschreibt die Auswahl für Screenreader, z. B. "Gruppe". */
  label: string;
  /** Segmente teilen sich die volle Breite. */
  block?: boolean;
  className?: string;
}

/** Auswahl aus 2 bis 4 gleichrangigen Optionen, z. B. SWP1 und SWP2. */
export function SegmentedControl<T extends string = string>({ options, value, onChange, label, block, className }: SegmentedControlProps<T>) {
  return (
    <div
      className={cx('sm-seg', block && 'sm-seg--block', className)}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) => {
        const el = moveFocus(event, '[role="radio"]');
        const next = el?.getAttribute('data-value');
        if (next) onChange(next as T);
      }}
    >
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            data-value={o.value}
            className="sm-seg__item"
            onClick={() => onChange(o.value)}
          >
            {o.icon && <Icon name={o.icon} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Tabs ---------- */

export interface TabItem {
  id: string;
  label: React.ReactNode;
  /** Zahl hinter dem Text, z. B. offene Einträge. */
  count?: number;
  /** id des Bereichs, den dieser Tab zeigt. */
  controls?: string;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}

/** Reiter für Ansichten derselben Sache, z. B. Anwesenheit und Notenvorschläge einer Gruppe. */
export function Tabs({ items, value, onChange, label, className }: TabsProps) {
  return (
    <div
      className={cx('sm-tabs', className)}
      role="tablist"
      aria-label={label}
      onKeyDown={(event) => {
        const el = moveFocus(event, '[role="tab"]');
        const next = el?.getAttribute('data-id');
        if (next) onChange(next);
      }}
    >
      {items.map((t) => {
        const selected = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={selected}
            aria-controls={t.controls}
            tabIndex={selected ? 0 : -1}
            data-id={t.id}
            className="sm-tab"
            onClick={() => onChange(t.id)}
          >
            {t.label}
            {t.count !== undefined && <span className="sm-tab__count">{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
