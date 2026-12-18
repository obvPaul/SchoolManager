import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';
import type { Profile, Role } from '@shared/auth';
import { AuthContext, type AuthState } from '@/features/auth/AuthContext';

export function testProfile(role: Role | null = 'student'): Profile {
  return {
    id: 'u1',
    fullName: 'Lena Bauer',
    email: 'lena@schule.at',
    role,
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  };
}

type Options = { auth?: Partial<AuthState>; route?: string };

/** Rendert mit Router und einem festen Anmeldezustand, ohne Supabase. */
export function renderWithAuth(ui: ReactElement, { auth = {}, route = '/' }: Options = {}) {
  const profile = auth.profile === undefined ? null : auth.profile;
  const value: AuthState = {
    loading: false,
    profile,
    role: profile?.role ?? null,
    chooseRole: vi.fn(),
    logout: vi.fn(),
    ...auth,
  };
  const result = render(
    <AuthContext.Provider value={value}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthContext.Provider>,
  );
  return { ...result, auth: value };
}
