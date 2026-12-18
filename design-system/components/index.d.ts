// SchoolManager: Typen der Komponenten (Dokumentation). Quelle: components/src.
import type * as React from 'react';

// ---- icons ----
/** Alle Icons des Satzes. */
export type IconName = 'check' | 'x' | 'plus' | 'minus' | 'chevron-right' | 'chevron-left' | 'chevron-down' | 'chevron-up' | 'arrow-right' | 'arrow-left' | 'undo' | 'calendar' | 'clock' | 'user' | 'users' | 'book' | 'grade' | 'list' | 'grid' | 'home' | 'search' | 'sliders' | 'sun' | 'moon' | 'logout' | 'bell' | 'info' | 'alert' | 'edit' | 'download' | 'more' | 'menu' | 'door';
/** Wofür jedes Icon steht. Ein Icon bedeutet überall dasselbe. */
export declare const ICON_MEANINGS: Record<IconName, string>;
export declare const ICON_NAMES: IconName[];

// ---- Icon ----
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
export declare function Icon({ name, size, label, className, ...rest }: IconProps): React.JSX.Element;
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
export declare function Logo({ size, markOnly, href, inverse, className, ...rest }: LogoProps): React.JSX.Element;

// ---- actions ----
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
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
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
export declare const IconButton: React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface GoogleSignInButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    block?: boolean;
    loading?: boolean;
}
/**
 * Anmeldung mit dem Google-Konto der Schule. Farben, Rahmen und das G folgen Googles Vorgaben
 * und werden nicht an die Palette angepasst.
 */
export declare const GoogleSignInButton: React.ForwardRefExoticComponent<GoogleSignInButtonProps & React.RefAttributes<HTMLButtonElement>>;
export type Theme = 'light' | 'dark';
/** Schaltet das Farbschema um, ohne dass Übergänge mitlaufen. */
export declare function applyTheme(theme: Theme, root?: HTMLElement): void;
export interface ThemeToggleProps extends Omit<IconButtonProps, 'icon' | 'label' | 'onChange'> {
    /** Gesteuert: aktuelles Schema. Ohne Angabe liest der Schalter data-theme vom html-Element. */
    theme?: Theme;
    onChange?: (theme: Theme) => void;
}
/** Wechselt zwischen hellem und dunklem Modus. Das Icon zeigt das Ziel des Wechsels. */
export declare function ThemeToggle({ theme, onChange, onClick, ...rest }: ThemeToggleProps): React.JSX.Element;

// ---- inputs ----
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
export declare const TextField: React.ForwardRefExoticComponent<TextFieldProps & React.RefAttributes<HTMLInputElement>>;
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
export declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: React.ReactNode;
}
/** Ankreuzfeld als Kästchen. Für Ein/Aus mit sofortiger Wirkung Switch verwenden. */
export declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLInputElement>>;
export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
    checked: boolean;
    onChange?: (checked: boolean) => void;
    label: React.ReactNode;
}
/** Ein/Aus-Schalter mit sofortiger Wirkung. Der Griff ist ein Kästchen, kein Kreis. */
export declare function Switch({ checked, onChange, label, className, onClick, ...rest }: SwitchProps): React.JSX.Element;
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
export declare function SegmentedControl<T extends string = string>({ options, value, onChange, label, block, className }: SegmentedControlProps<T>): React.JSX.Element;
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
export declare function Tabs({ items, value, onChange, label, className }: TabsProps): React.JSX.Element;

// ---- display ----
export type TagTone = 'outline' | 'neutral' | 'present' | 'absent' | 'accent' | 'solid';
export interface TagProps extends React.HTMLAttributes<HTMLElement> {
    /** outline: Kategorie. neutral: Zustand ohne Wertung. present/absent: Anwesenheit. accent: Hinweis wie "Jetzt". solid: festgelegt. */
    tone?: TagTone;
    size?: 'sm' | 'md';
    /** Macht den Tag zu einem Filter-Schalter (button mit aria-pressed). */
    pressed?: boolean;
}
/** Kurzes Etikett. Text immer in Tintenfarbe, Farbe nur in der Fläche, kein Punkt davor. */
export declare function Tag({ tone, size, pressed, onClick, className, children, ...rest }: TagProps): React.JSX.Element;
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
export declare function Avatar({ name, src, size, me, className, ...rest }: AvatarProps): React.JSX.Element;
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    title?: React.ReactNode;
    /** Eine Zeile unter dem Titel, z. B. Datum oder Gruppe. */
    meta?: React.ReactNode;
    /** Rechts im Kopf: Zahl, Tag oder kleine Aktion. */
    aside?: React.ReactNode;
    /** Fußzeile mit Trennlinie. */
    footer?: React.ReactNode;
    /** Titel in Newsreader für die Hauptkarte einer Seite. */
    serifTitle?: boolean;
    /** sunken: vertiefte Fläche ohne Rahmen, für Nebeninformationen. */
    variant?: 'surface' | 'sunken';
    /** Ohne Innenabstand, wenn Listen oder Tabellen bis an den Rand laufen. */
    flush?: boolean;
    as?: 'section' | 'div' | 'article' | 'aside';
    headingLevel?: 2 | 3 | 4;
}
/** Fläche für eine zusammengehörige Einheit. Keine Karte in der Karte. */
export declare function Card({ title, meta, aside, footer, serifTitle, variant, flush, as: Root, headingLevel, className, children, ...rest }: CardProps): React.JSX.Element;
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
export declare function StatGroup({ items, columns, className, style, ...rest }: StatGroupProps): React.JSX.Element;
export type ListProps = React.HTMLAttributes<HTMLUListElement>;
/** Liste aus Zeilen mit Trennlinien. Enthält ListRow-Elemente. */
export declare function List({ className, ...rest }: ListProps): React.JSX.Element;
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
export declare function ListRow({ title, meta, leading, trailing, tone, inset, href, onClick, className, ...rest }: ListRowProps): React.JSX.Element;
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
export declare function Meter({ label, value, segments, total, note, slim, className, ...rest }: MeterProps): React.JSX.Element;
export interface NoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** neutral: Information. attention: braucht eine Handlung (violett). present: Bestätigung (blau). */
    tone?: 'neutral' | 'attention' | 'present';
    title?: React.ReactNode;
    icon?: IconName;
    /** Kleine Aktion rechts, meist ein ghost-Button. */
    action?: React.ReactNode;
}
/** Hinweis im Seitenfluss. Für Meldungen, die verschwinden dürfen, Toast verwenden. */
export declare function Notice({ tone, title, icon, action, className, children, ...rest }: NoticeProps): React.JSX.Element;
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
    icon?: IconName;
    /** Z. B. "Rückgängig". */
    actionLabel?: string;
    onAction?: () => void;
}
/** Kurze Rückmeldung nach einer Aktion, unten mittig. Höchstens eine Aktion. */
export declare function Toast({ icon, actionLabel, onAction, className, children, ...rest }: ToastProps): React.JSX.Element;
/** Feste Position für Toasts. Liest Änderungen höflich vor (aria-live). */
export declare function ToastRegion({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    icon?: IconName;
    title: React.ReactNode;
    text?: React.ReactNode;
    action?: React.ReactNode;
}
/** Was eine Ansicht zeigt, bevor es Inhalt gibt: was fehlt und was als Nächstes zu tun ist. */
export declare function EmptyState({ icon, title, text, action, className, ...rest }: EmptyStateProps): React.JSX.Element;
export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
    shape?: 'text' | 'rect' | 'circle';
    width?: number | string;
    height?: number | string;
}
/** Platzhalter beim Laden. Hält das Layout, damit nichts springt. */
export declare function Skeleton({ shape, width, height, className, style, ...rest }: SkeletonProps): React.JSX.Element;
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
    sort?: {
        key: string;
        direction: 'ascending' | 'descending';
    };
    onSort?: (key: string) => void;
}
/** Tabelle für Listen mit mehreren Werten pro Person, z. B. Notenvorschläge einer Gruppe. */
export declare function DataTable<T>({ columns, rows, rowKey, caption, stack, sort, onSort, className, ...rest }: DataTableProps<T>): React.JSX.Element;

// ---- attendance ----
export type Attendance = 'present' | 'absent';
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
export declare function AttendanceToggle({ value, onChange, student, compact, disabled, className }: AttendanceToggleProps): React.JSX.Element;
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
export declare function AttendanceList({ title, meta, students, value, onChange, onMarkAllPresent, status, savedAt, compact, className, ...rest }: AttendanceListProps): React.JSX.Element;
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
export declare function AttendanceGrid({ students, weeks, marks, currentLessonId, onCellClick, size, lowBelow, legend, rowHeader, currentLabel, className, ...rest }: AttendanceGridProps): React.JSX.Element;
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
export declare function LessonStrip({ lessons, selectedId, onSelect, label, className, ...rest }: LessonStripProps): React.JSX.Element;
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
export declare function PeriodNav({ label, sublabel, onPrevious, onNext, previousLabel, nextLabel, className, ...rest }: PeriodNavProps): React.JSX.Element;

// ---- grades ----
/** Österreichische Notenskala. */
export type Grade = 1 | 2 | 3 | 4 | 5;
export declare const GRADES: Grade[];
export declare const GRADE_WORDS: Record<Grade, string>;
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
export declare function GradeScale({ suggested, value, onChange, label, className }: GradeScaleProps): React.JSX.Element;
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
export declare function GradeSuggestion({ suggested, value, label, basis, note, actions, onChange, compact, className, ...rest }: GradeSuggestionProps): React.JSX.Element;

// ---- navigation ----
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
export declare function TopBar({ items, user, onUserClick, end, logoHref, className, ...rest }: TopBarProps): React.JSX.Element;
export interface TabBarProps extends React.HTMLAttributes<HTMLElement> {
    /** Drei bis fünf Bereiche, jeder mit Icon. */
    items: Array<NavItem & {
        icon: IconName;
    }>;
    /** Im Seitenfluss statt fest am unteren Rand, z. B. für Vorschauen. */
    inline?: boolean;
}
/** Navigation am unteren Rand auf dem Handy. Ab 601 px ausgeblendet, dann gilt die TopBar. */
export declare function TabBar({ items, inline, className, style, ...rest }: TabBarProps): React.JSX.Element;
export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    /** Benennt den Kontext: Tag, Gruppe oder Person. Keine Begrüßung. */
    title: React.ReactNode;
    meta?: React.ReactNode;
    /** Rechts: Zeitraum-Navigation, Segment-Schalter, eine Hauptaktion. */
    actions?: React.ReactNode;
}
/** Seitentitel in Newsreader mit Metazeile und Aktionen. Eine h1 je Seite. */
export declare function PageHeader({ title, meta, actions, className, ...rest }: PageHeaderProps): React.JSX.Element;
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
export declare function Menu({ items, header, label, onClose, still, className, ...rest }: MenuProps): React.JSX.Element;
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
export declare function Dialog({ open, onClose, title, children, actions, inline, className }: DialogProps): React.JSX.Element | null;
export interface AppShellProps {
    topBar: TopBarProps;
    /** Gleiche Bereiche wie in der TopBar, mit Icons. Erscheint nur unter 600 px. */
    tabBar?: TabBarProps;
    children: React.ReactNode;
    className?: string;
}
/** Rahmen jeder angemeldeten Seite: Sprunglink, TopBar, Hauptbereich, auf dem Handy die TabBar. */
export declare function AppShell({ topBar, tabBar, children, className }: AppShellProps): React.JSX.Element;

declare global {
  interface Window {
    SchoolManager: {
      Icon: typeof Icon;
      Logo: typeof Logo;
      ICON_NAMES: typeof ICON_NAMES;
      ICON_MEANINGS: typeof ICON_MEANINGS;
      Button: typeof Button;
      IconButton: typeof IconButton;
      GoogleSignInButton: typeof GoogleSignInButton;
      ThemeToggle: typeof ThemeToggle;
      applyTheme: typeof applyTheme;
      TextField: typeof TextField;
      Select: typeof Select;
      Checkbox: typeof Checkbox;
      Switch: typeof Switch;
      SegmentedControl: typeof SegmentedControl;
      Tabs: typeof Tabs;
      Tag: typeof Tag;
      Avatar: typeof Avatar;
      Card: typeof Card;
      StatGroup: typeof StatGroup;
      List: typeof List;
      ListRow: typeof ListRow;
      Meter: typeof Meter;
      Notice: typeof Notice;
      Toast: typeof Toast;
      ToastRegion: typeof ToastRegion;
      EmptyState: typeof EmptyState;
      Skeleton: typeof Skeleton;
      DataTable: typeof DataTable;
      AttendanceToggle: typeof AttendanceToggle;
      AttendanceList: typeof AttendanceList;
      AttendanceGrid: typeof AttendanceGrid;
      LessonStrip: typeof LessonStrip;
      PeriodNav: typeof PeriodNav;
      GradeScale: typeof GradeScale;
      GradeSuggestion: typeof GradeSuggestion;
      GRADES: typeof GRADES;
      GRADE_WORDS: typeof GRADE_WORDS;
      TopBar: typeof TopBar;
      TabBar: typeof TabBar;
      PageHeader: typeof PageHeader;
      Menu: typeof Menu;
      Dialog: typeof Dialog;
      AppShell: typeof AppShell;
    };
  }
}
