import * as React from 'react';
import { ICON_PATHS, LOGO_MARK_PATH, type IconName } from './icons';
import { cx } from './util';

export type { IconName };
export { ICON_NAMES, ICON_MEANINGS } from './icons';

/** Nur Vielfache von 11: so liegt jedes Kästchen auf ganzen Pixeln. */
export type IconSize = 22 | 33 | 44;

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'children'> {
  /** Name aus dem Icon-Satz. */
  name: IconName;
  /** Kantenlänge in px. Standard 22. */
  size?: IconSize;
  /** Text für Screenreader. Ohne label ist das Icon dekorativ und wird ausgeblendet. */
  label?: string;
}

/** Pixel-Icon auf dem 11er-Raster, eingefärbt mit der Textfarbe (currentColor). */
export function Icon({ name, size = 22, label, className, ...rest }: IconProps) {
  return (
    <svg
      className={cx('sm-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 11 11"
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

export interface LogoProps extends React.HTMLAttributes<HTMLElement> {
  /** md für Kopfleisten, lg für Anmeldung und Startbildschirm. */
  size?: 'md' | 'lg';
  /** Nur das Zeichen zeigen. Der Name bleibt für Screenreader erhalten. */
  markOnly?: boolean;
  /** Macht das Logo zum Link, meist auf die Startseite. */
  href?: string;
  /** Papierfarben für die violette Fläche (Anmeldung, Cover). */
  inverse?: boolean;
}

/** Logo: neun Kästchen in Violett, das letzte noch offen, daneben der Name in Newsreader. */
export function Logo({ size = 'md', markOnly, href, inverse, className, ...rest }: LogoProps) {
  const px = size === 'lg' ? 33 : 22;
  const content = (
    <>
      <svg
        className="sm-icon sm-logo__mark"
        width={px}
        height={px}
        viewBox="0 0 11 11"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d={LOGO_MARK_PATH} />
      </svg>
      <span className={markOnly ? 'sm-sr' : 'sm-logo__word'}>SchoolManager</span>
    </>
  );
  const classes = cx('sm-logo', size === 'lg' && 'sm-logo--lg', inverse && 'sm-logo--inverse', className);
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <span className={classes} {...rest}>
      {content}
    </span>
  );
}
