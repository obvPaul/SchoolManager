// SchoolManager, Gestaltung "Klassenbuch". Alle Komponenten an einer Stelle.
// Klassen in bundle.css beginnen mit sm-, Farben und Maße kommen aus tokens.json.

export { Icon, Logo, ICON_NAMES, ICON_MEANINGS } from './Icon';
export type { IconProps, IconName, IconSize, LogoProps } from './Icon';

export { Button, IconButton, GoogleSignInButton, ThemeToggle, applyTheme } from './actions';
export type { ButtonProps, IconButtonProps, GoogleSignInButtonProps, ThemeToggleProps, Theme } from './actions';

export { TextField, Select, Checkbox, Switch, SegmentedControl, Tabs } from './inputs';
export type {
  TextFieldProps,
  SelectProps,
  SelectOption,
  CheckboxProps,
  SwitchProps,
  SegmentedControlProps,
  SegmentOption,
  TabsProps,
  TabItem,
} from './inputs';

export { Tag, Avatar, Card, StatGroup, List, ListRow, Meter, Notice, Toast, ToastRegion, EmptyState, Skeleton, DataTable } from './display';
export type {
  TagProps,
  TagTone,
  AvatarProps,
  CardProps,
  StatGroupProps,
  StatItem,
  ListProps,
  ListRowProps,
  MeterProps,
  MeterSegment,
  NoticeProps,
  ToastProps,
  EmptyStateProps,
  SkeletonProps,
  DataTableProps,
  DataTableColumn,
} from './display';

export { AttendanceToggle, AttendanceList, AttendanceGrid, LessonStrip, PeriodNav } from './attendance';
export type {
  Attendance,
  AttendanceToggleProps,
  AttendanceListProps,
  AttendanceStudent,
  AttendanceGridProps,
  GridWeek,
  GridLesson,
  GridStudent,
  LessonStripProps,
  LessonItem,
  PeriodNavProps,
} from './attendance';

export { GradeScale, GradeSuggestion, GRADES, GRADE_WORDS } from './grades';
export type { Grade, GradeScaleProps, GradeSuggestionProps, GradeBasisItem } from './grades';

export { TopBar, TabBar, PageHeader, Menu, Dialog, AppShell } from './navigation';
export type { NavItem, UserInfo, TopBarProps, TabBarProps, PageHeaderProps, MenuProps, MenuItem, DialogProps, AppShellProps } from './navigation';
