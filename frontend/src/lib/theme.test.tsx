import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '@/ui';
import { readTheme, useTheme } from './theme';

function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <ThemeToggle theme={theme} onChange={setTheme} />;
}

function mockSystemDark(dark: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: dark, media: query }));
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  mockSystemDark(false);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('theme', () => {
  it('falls back to the system setting', () => {
    mockSystemDark(true);

    expect(readTheme()).toBe('dark');
  });

  it('prefers the stored choice', () => {
    mockSystemDark(true);
    localStorage.setItem('schoolmanager.theme', 'light');

    expect(readTheme()).toBe('light');
  });

  it('switches to dark and remembers it', async () => {
    render(<ThemeSwitch />);

    await userEvent.click(screen.getByRole('button', { name: 'Zu Dunkel wechseln' }));

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('schoolmanager.theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Zu Hell wechseln' })).toBeInTheDocument();
  });
});
