import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import type { Role } from '@shared/auth';
import { renderWithAuth, testProfile } from '@/test/renderWithAuth';
import { ProtectedRoute } from './ProtectedRoute';

function routes(role?: Role) {
  return (
    <Routes>
      <Route path="/login" element={<p>Login</p>} />
      <Route path="/role" element={<p>Rollenwahl</p>} />
      <Route element={<ProtectedRoute role={role} />}>
        <Route path="/" element={<p>Geschützt</p>} />
      </Route>
    </Routes>
  );
}

describe('ProtectedRoute', () => {
  it('sends logged out users to the login', () => {
    renderWithAuth(routes(), { auth: { profile: null } });

    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('sends users without role to the role choice', () => {
    renderWithAuth(routes(), { auth: { profile: testProfile(null) } });

    expect(screen.getByText('Rollenwahl')).toBeInTheDocument();
  });

  it('shows the page for a logged in user', () => {
    renderWithAuth(routes(), { auth: { profile: testProfile('student') } });

    expect(screen.getByText('Geschützt')).toBeInTheDocument();
  });

  it('blocks students from teacher pages', () => {
    renderWithAuth(routes('teacher'), { auth: { profile: testProfile('student') } });

    expect(screen.getByText('Kein Zugriff')).toBeInTheDocument();
    expect(screen.queryByText('Geschützt')).not.toBeInTheDocument();
  });
});
