import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import * as ui from '@/ui';

const noop = () => undefined;
const student = { id: 's1', name: 'Lena Bauer' };
const topBar = { items: [{ label: 'Fächer', href: '/subjects', current: true }] };

const examples: Record<string, ReactElement> = {
  Icon: <ui.Icon name="calendar" />,
  Logo: <ui.Logo />,
  Button: <ui.Button>Speichern</ui.Button>,
  IconButton: <ui.IconButton icon="edit" label="Bearbeiten" />,
  GoogleSignInButton: <ui.GoogleSignInButton />,
  ThemeToggle: <ui.ThemeToggle />,
  TextField: <ui.TextField label="E-Mail" />,
  Select: <ui.Select label="Fach" options={[{ value: 'm', label: 'Mathematik' }]} />,
  Checkbox: <ui.Checkbox label="Angemeldet bleiben" />,
  Switch: <ui.Switch checked={false} label="Benachrichtigungen" />,
  SegmentedControl: (
    <ui.SegmentedControl
      label="Ansicht"
      value="week"
      onChange={noop}
      options={[{ value: 'week', label: 'Woche' }]}
    />
  ),
  Tabs: <ui.Tabs items={[{ id: 'a', label: 'Alle' }]} value="a" onChange={noop} />,
  Tag: <ui.Tag>Offen</ui.Tag>,
  Avatar: <ui.Avatar name="Lena Bauer" />,
  Card: <ui.Card title="Mathematik">Inhalt</ui.Card>,
  StatGroup: <ui.StatGroup items={[{ label: 'Termine', value: 3 }]} />,
  List: (
    <ui.List>
      <ui.ListRow title="Eintrag" />
    </ui.List>
  ),
  ListRow: (
    <ul>
      <ui.ListRow title="Eintrag" />
    </ul>
  ),
  Meter: <ui.Meter label="Anwesenheit" segments={[{ tone: 'present', value: 8, label: 'Da' }]} />,
  Notice: <ui.Notice title="Hinweis">Text</ui.Notice>,
  Toast: <ui.Toast>Gespeichert</ui.Toast>,
  ToastRegion: <ui.ToastRegion />,
  EmptyState: <ui.EmptyState title="Noch nichts da" />,
  Skeleton: <ui.Skeleton />,
  DataTable: (
    <ui.DataTable
      columns={[{ key: 'name', header: 'Name' }]}
      rows={[student]}
      rowKey={(row) => row.id}
    />
  ),
  AttendanceToggle: <ui.AttendanceToggle student="Lena Bauer" />,
  AttendanceList: <ui.AttendanceList title="SWP1" students={[student]} value={{}} />,
  AttendanceGrid: (
    <ui.AttendanceGrid
      students={[student]}
      weeks={[{ id: 'w1', label: 'KW 1', lessons: [{ id: 'l1', label: 'Mo' }] }]}
      marks={{}}
    />
  ),
  LessonStrip: <ui.LessonStrip lessons={[{ id: 'l1', period: 1, time: '08:00' }]} />,
  PeriodNav: <ui.PeriodNav label="Jänner" />,
  GradeScale: <ui.GradeScale />,
  GradeSuggestion: <ui.GradeSuggestion suggested={2} />,
  TopBar: <ui.TopBar {...topBar} />,
  TabBar: <ui.TabBar items={[{ label: 'Fächer', icon: 'book' }]} />,
  PageHeader: <ui.PageHeader title="Fächer" />,
  Menu: <ui.Menu items={[{ label: 'Abmelden', icon: 'logout' }]} />,
  Dialog: (
    <ui.Dialog open title="Termin verschieben" inline>
      Text
    </ui.Dialog>
  ),
  AppShell: <ui.AppShell topBar={topBar}>Inhalt</ui.AppShell>,
};

const componentNames = Object.entries(ui)
  .filter(([name, value]) => /^[A-Z][a-z]/.test(name) && typeof value !== 'string')
  .filter(([, value]) => typeof value === 'function' || typeof value === 'object')
  .map(([name]) => name);

describe('@/ui', () => {
  it('has an example for every exported component', () => {
    expect(Object.keys(examples).sort()).toEqual(componentNames.sort());
  });

  it.each(Object.entries(examples))('renders %s', (_name, element) => {
    const { container } = render(element);

    expect(container).not.toBeEmptyDOMElement();
  });
});
