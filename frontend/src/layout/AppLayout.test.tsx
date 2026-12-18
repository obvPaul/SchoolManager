import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import type { Role } from '@shared/auth';
import { renderWithAuth, testProfile } from '@/test/renderWithAuth';
import { AppLayout } from './AppLayout';

function renderLayout(role: Role, route = '/subjects') {
  return renderWithAuth(
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/subjects" element={<p>Fächerseite</p>} />
        <Route path="/appointments" element={<p>Terminseite</p>} />
        <Route path="/pools/:id" element={<p>Poolseite</p>} />
      </Route>
    </Routes>,
    { auth: { profile: testProfile(role) }, route },
  );
}

function topNavigation() {
  return within(screen.getAllByRole('navigation', { name: 'Hauptnavigation' })[0]!);
}

function linkNames() {
  return topNavigation()
    .getAllByRole('link')
    .map((link) => link.textContent);
}

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('AppLayout', () => {
  it('shows subjects, appointments and grades to students', () => {
    renderLayout('student');

    expect(linkNames()).toEqual(['Fächer', 'Termine', 'Noten']);
  });

  it('shows subjects and appointments to teachers', () => {
    renderLayout('teacher');

    expect(linkNames()).toEqual(['Fächer', 'Termine']);
  });

  it('marks the current area, also inside a pool', () => {
    renderLayout('student', '/pools/p1');

    expect(topNavigation().getByRole('link', { name: 'Fächer' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByText('Poolseite')).toBeInTheDocument();
  });

  it('navigates inside the app when a link is clicked', async () => {
    renderLayout('student');

    await userEvent.click(topNavigation().getByRole('link', { name: 'Termine' }));

    expect(screen.getByText('Terminseite')).toBeInTheDocument();
  });

  it('logs out from the account menu', async () => {
    const { auth } = renderLayout('teacher');

    await userEvent.click(screen.getByRole('button', { name: 'Konto: Lena Bauer' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Abmelden' }));

    expect(auth.logout).toHaveBeenCalled();
  });
});
