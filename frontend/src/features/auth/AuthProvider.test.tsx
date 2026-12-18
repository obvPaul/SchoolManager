import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { testProfile } from '@/test/renderWithAuth';
import { AuthProvider } from './AuthProvider';
import { useAuth } from './useAuth';

vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
      signOut: vi.fn(),
    },
  },
}));

vi.mock('@/lib/api', () => ({ api: { get: vi.fn(), patch: vi.fn() } }));

function mockSession(signedIn: boolean) {
  vi.mocked(supabase.auth.getSession).mockResolvedValue({
    data: { session: signedIn ? { access_token: 'token' } : null },
    error: null,
  } as Awaited<ReturnType<typeof supabase.auth.getSession>>);
}

function Probe() {
  const { loading, profile, role, chooseRole, logout } = useAuth();
  if (loading) return <p>Lädt</p>;
  return (
    <div>
      <p>{profile ? `${profile.fullName} (${role ?? 'ohne Rolle'})` : 'Abgemeldet'}</p>
      <button onClick={() => chooseRole('teacher')}>Lehrer</button>
      <button onClick={logout}>Abmelden</button>
    </div>
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('AuthProvider', () => {
  it('stays logged out without session', async () => {
    mockSession(false);

    render(<AuthProvider>{<Probe />}</AuthProvider>);

    expect(await screen.findByText('Abgemeldet')).toBeInTheDocument();
    expect(api.get).not.toHaveBeenCalled();
  });

  it('loads the profile for a session and saves the role', async () => {
    mockSession(true);
    vi.mocked(api.get).mockResolvedValue(testProfile(null));
    vi.mocked(api.patch).mockResolvedValue(testProfile('teacher'));

    render(<AuthProvider>{<Probe />}</AuthProvider>);

    expect(await screen.findByText('Lena Bauer (ohne Rolle)')).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledWith('/me');

    await userEvent.click(screen.getByRole('button', { name: 'Lehrer' }));

    expect(api.patch).toHaveBeenCalledWith('/me/role', { role: 'teacher' });
    expect(await screen.findByText('Lena Bauer (teacher)')).toBeInTheDocument();
  });

  it('logs out', async () => {
    mockSession(true);
    vi.mocked(api.get).mockResolvedValue(testProfile('student'));
    render(<AuthProvider>{<Probe />}</AuthProvider>);
    await screen.findByText('Lena Bauer (student)');

    await act(() => userEvent.click(screen.getByRole('button', { name: 'Abmelden' })));

    await waitFor(() => expect(screen.getByText('Abgemeldet')).toBeInTheDocument());
    expect(supabase.auth.signOut).toHaveBeenCalled();
  });
});
