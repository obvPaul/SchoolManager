import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithAuth } from '@/test/renderWithAuth';
import { LoginPage } from './LoginPage';
import type * as providers from './providers';
import { LoginError, signInWithEmail, signInWithGoogle, signUpWithEmail } from './providers';

vi.mock('./providers', async (importOriginal) => ({
  ...(await importOriginal<typeof providers>()),
  signInWithGoogle: vi.fn(),
  signInWithEmail: vi.fn(),
  signUpWithEmail: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

async function fillEmailForm(email: string, password: string) {
  await userEvent.type(screen.getByLabelText('E-Mail-Adresse'), email);
  await userEvent.type(screen.getByLabelText('Passwort'), password);
}

describe('LoginPage', () => {
  it('shows the google button and the email form', () => {
    renderWithAuth(<LoginPage />, { route: '/login' });

    expect(screen.getByRole('button', { name: 'Mit Google anmelden' })).toBeInTheDocument();
    expect(screen.getByLabelText('E-Mail-Adresse')).toBeInTheDocument();
    expect(screen.getByLabelText('Passwort')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Anmelden' })).toBeInTheDocument();
  });

  it('starts the google login', async () => {
    renderWithAuth(<LoginPage />, { route: '/login' });

    await userEvent.click(screen.getByRole('button', { name: 'Mit Google anmelden' }));

    expect(signInWithGoogle).toHaveBeenCalled();
  });

  it('shows an error for a wrong password', async () => {
    vi.mocked(signInWithEmail).mockRejectedValue(
      new LoginError('invalid_credentials', 'E-Mail-Adresse oder Passwort stimmt nicht'),
    );
    renderWithAuth(<LoginPage />, { route: '/login' });

    await fillEmailForm('lena@schule.at', 'falsch123');
    await userEvent.click(screen.getByRole('button', { name: 'Anmelden' }));

    expect(signInWithEmail).toHaveBeenCalledWith({
      email: 'lena@schule.at',
      password: 'falsch123',
    });
    expect(
      await screen.findByText('E-Mail-Adresse oder Passwort stimmt nicht'),
    ).toBeInTheDocument();
    expect(screen.getByText('Anmeldung fehlgeschlagen')).toBeInTheDocument();
  });

  it('registers with name, email and password', async () => {
    renderWithAuth(<LoginPage />, { route: '/login' });

    await userEvent.click(screen.getByRole('radio', { name: 'Registrieren' }));
    await userEvent.type(screen.getByLabelText('Name'), 'Lena Bauer');
    await fillEmailForm('lena@schule.at', 'geheim123');
    await userEvent.click(screen.getByRole('button', { name: 'Konto anlegen' }));

    expect(signUpWithEmail).toHaveBeenCalledWith(
      { email: 'lena@schule.at', password: 'geheim123' },
      'Lena Bauer',
    );
  });
});
