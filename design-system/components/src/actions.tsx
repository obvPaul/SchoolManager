import * as React from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './util';

/* ---------- Button ---------- */

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: die eine Hauptaktion einer Ansicht. secondary: alles Weitere. ghost: leise Aktionen in Leisten und Listen. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** sm 32 px, md 40 px, lg 48 px. Auf Touch-Geräten mindestens 44 px. */
  size?: 'sm' | 'md' | 'lg';
  /** Volle Breite, z. B. im Anmeldeformular oder auf dem Handy. */
  block?: boolean;
  /** Icon vor dem Text. */
  icon?: IconName;
  /** Icon nach dem Text, z. B. arrow-right für "Weiter". */
  iconEnd?: IconName;
  /** Zeigt drei Kästchen als Ladeanzeige und blockiert weitere Klicks. */
  loading?: boolean;
}

/** Schaltfläche für Aktionen. Text immer als Verb ("Note festlegen", "Exportieren"), ohne Punkt. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', block, icon, iconEnd, loading, className, children, type = 'button', onClick, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'sm-btn',
        `sm-btn--${variant}`,
        size !== 'md' && `sm-btn--${size}`,
        block && 'sm-btn--block',
        !children && 'sm-btn--icon-only',
        className,
      )}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...rest}
    >
      {loading ? (
        <span className="sm-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      ) : (
        icon && <Icon name={icon} />
      )}
      {children}
      {iconEnd && !loading && <Icon name={iconEnd} />}
    </button>
  );
});

/* ---------- IconButton ---------- */

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Pflicht: wird als aria-label und Tooltip verwendet. */
  label: string;
  /** sm 32 px (Trefferfläche 44 px), md 40 px. */
  size?: 'sm' | 'md';
  /** outline: mit Rahmen, für freistehende Schalter wie die Zeitraum-Navigation. */
  variant?: 'ghost' | 'outline';
}

/** Schaltfläche nur mit Icon. Die Trefferfläche ist größer als die sichtbare Fläche. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, size = 'md', variant = 'ghost', className, type = 'button', title, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('sm-iconbtn', size === 'sm' && 'sm-iconbtn--sm', variant === 'outline' && 'sm-iconbtn--outline', className)}
      aria-label={label}
      title={title ?? label}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
});

/* ---------- Google-Anmeldung ---------- */

export interface GoogleSignInButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  block?: boolean;
  loading?: boolean;
}

const GOOGLE_G = [  // unverändert aus Googles offiziellem G (viewBox 0 0 118 120)
  { d: "M117.6,61.3636364 C117.6,57.1090909 117.218182,53.0181818 116.509091,49.0909091 L60,49.0909091 L60,72.3 L92.2909091,72.3 C90.9,79.8 86.6727273,86.1545455 80.3181818,90.4090909 L80.3181818,105.463636 L99.7090909,105.463636 C111.054545,95.0181818 117.6,79.6363636 117.6,61.3636364 L117.6,61.3636364 Z", fill: "#4285F4" },
  { d: "M60,120 C76.2,120 89.7818182,114.627273 99.7090909,105.463636 L80.3181818,90.4090909 C74.9454545,94.0090909 68.0727273,96.1363636 60,96.1363636 C44.3727273,96.1363636 31.1454545,85.5818182 26.4272727,71.4 L6.38181818,71.4 L6.38181818,86.9454545 C16.2545455,106.554545 36.5454545,120 60,120 L60,120 Z", fill: "#34A853" },
  { d: "M26.4272727,71.4 C25.2272727,67.8 24.5454545,63.9545455 24.5454545,60 C24.5454545,56.0454545 25.2272727,52.2 26.4272727,48.6 L26.4272727,33.0545455 L6.38181818,33.0545455 C2.31818182,41.1545455 0,50.3181818 0,60 C0,69.6818182 2.31818182,78.8454545 6.38181818,86.9454545 L26.4272727,71.4 L26.4272727,71.4 Z", fill: "#FBBC05" },
  { d: "M60,23.8636364 C68.8090909,23.8636364 76.7181818,26.8909091 82.9363636,32.8363636 L100.145455,15.6272727 C89.7545455,5.94545455 76.1727273,0 60,0 C36.5454545,0 16.2545455,13.4454545 6.38181818,33.0545455 L26.4272727,48.6 C31.1454545,34.4181818 44.3727273,23.8636364 60,23.8636364 L60,23.8636364 Z", fill: "#EA4335" },
];

/**
 * Anmeldung mit dem Google-Konto der Schule. Farben, Rahmen und das G folgen Googles Vorgaben
 * und werden nicht an die Palette angepasst.
 */
export const GoogleSignInButton = React.forwardRef<HTMLButtonElement, GoogleSignInButtonProps>(function GoogleSignInButton(
  { block, loading, className, children = 'Mit Google anmelden', type = 'button', onClick, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('sm-google', block && 'sm-google--block', className)}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...rest}
    >
      {loading ? (
        <span className="sm-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      ) : (
        <svg viewBox="0 0 118 120" aria-hidden="true" focusable="false">
          {GOOGLE_G.map((p) => (
            <path key={p.fill} d={p.d} fill={p.fill} />
          ))}
        </svg>
      )}
      <span>{children}</span>
    </button>
  );
});

/* ---------- Hell/Dunkel ---------- */

export type Theme = 'light' | 'dark';

/** Schaltet das Farbschema um, ohne dass Übergänge mitlaufen. */
export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  root.classList.add('sm-theme-switching');
  root.setAttribute('data-theme', theme);
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.remove('sm-theme-switching'));
  });
}

export interface ThemeToggleProps extends Omit<IconButtonProps, 'icon' | 'label' | 'onChange'> {
  /** Gesteuert: aktuelles Schema. Ohne Angabe liest der Schalter data-theme vom html-Element. */
  theme?: Theme;
  onChange?: (theme: Theme) => void;
}

/** Wechselt zwischen hellem und dunklem Modus. Das Icon zeigt das Ziel des Wechsels. */
export function ThemeToggle({ theme, onChange, onClick, ...rest }: ThemeToggleProps) {
  const [own, setOwn] = React.useState<Theme>('light');
  React.useEffect(() => {
    if (theme) return;
    const root = document.documentElement;
    const read = () => setOwn(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [theme]);
  const active = theme ?? own;
  const target: Theme = active === 'dark' ? 'light' : 'dark';
  return (
    <IconButton
      icon={target === 'dark' ? 'moon' : 'sun'}
      label={target === 'dark' ? 'Zu Dunkel wechseln' : 'Zu Hell wechseln'}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (!theme) {
          applyTheme(target);
          setOwn(target);
        }
        onChange?.(target);
      }}
      {...rest}
    />
  );
}
