import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router';
import {
  Button,
  GoogleSignInButton,
  Logo,
  Notice,
  SegmentedControl,
  TextField,
  ThemeToggle,
} from '@/ui';
import { useTheme } from '@/lib/theme';
import { LoginPattern } from './LoginPattern';
import { LoginError, signInWithEmail, signInWithGoogle, signUpWithEmail } from './providers';
import { useAuth } from './useAuth';
import './auth.css';

type Mode = 'signIn' | 'signUp';

const modeOptions: Array<{ value: Mode; label: string }> = [
  { value: 'signIn', label: 'Anmelden' },
  { value: 'signUp', label: 'Registrieren' },
];

function messageOf(error: unknown): string {
  return error instanceof LoginError ? error.message : 'Die Anmeldung hat nicht geklappt';
}

export function LoginPage() {
  const { profile } = useAuth();
  const [theme, setTheme] = useTheme();
  const [mode, setMode] = useState<Mode>('signIn');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState<'google' | 'email' | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (profile) return <Navigate to="/" replace />;

  async function run(kind: 'google' | 'email', action: () => Promise<void>) {
    setBusy(kind);
    setError(null);
    try {
      await action();
    } catch (caught) {
      setError(messageOf(caught));
    } finally {
      setBusy(null);
    }
  }

  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const credentials = { email, password };
    void run('email', () =>
      mode === 'signIn'
        ? signInWithEmail(credentials)
        : signUpWithEmail(credentials, fullName.trim()),
    );
  }

  return (
    <div className="auth-login">
      <div className="auth-login__side">
        <Logo size="lg" />
        <main className="auth-login__main">
          <h1 className="t-display-xl">
            Prüfungen, Noten
            <br />
            und Termine
          </h1>
          <p className="t-lead auth-login__lead">
            Schüler sehen ihre Fächer, melden sich zu Überprüfungen an und finden Noten und Termine.
            Lehrer legen Themenpools an, vergeben Noten und verwalten die Termine.
          </p>
          <div className="auth-login__form">
            {error && (
              <Notice tone="attention" title="Anmeldung fehlgeschlagen">
                {error}
              </Notice>
            )}
            <GoogleSignInButton
              block
              loading={busy === 'google'}
              disabled={busy !== null}
              onClick={() => run('google', signInWithGoogle)}
            />
            <p className="t-caption auth-login__divider">Oder mit E-Mail-Adresse</p>
            <SegmentedControl
              label="Konto"
              block
              options={modeOptions}
              value={mode}
              onChange={setMode}
            />
            <form className="auth-login__fields" onSubmit={submitEmail}>
              {mode === 'signUp' && (
                <TextField
                  label="Name"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              )}
              <TextField
                label="E-Mail-Adresse"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <TextField
                label="Passwort"
                type="password"
                autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Button
                type="submit"
                variant="secondary"
                block
                loading={busy === 'email'}
                disabled={busy !== null}
              >
                {mode === 'signIn' ? 'Anmelden' : 'Konto anlegen'}
              </Button>
            </form>
          </div>
        </main>
        <footer className="t-caption auth-login__footer">
          <span>Bald mit dem Microsoft-365-Konto der Schule</span>
          <ThemeToggle theme={theme} onChange={setTheme} />
        </footer>
      </div>
      <LoginPattern />
    </div>
  );
}
