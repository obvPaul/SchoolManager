import { supabase } from '@/lib/supabase';

// Alle Anmeldewege an einer Stelle. Microsoft 365 mit den Schulkonten kommt später hier dazu
// (Supabase-Anbieter 'azure'), Google und E-Mail sind bis dahin Platzhalter.

export type EmailCredentials = { email: string; password: string };

export class LoginError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'LoginError';
  }
}

function toLoginError(error: { code?: string; message: string }): LoginError {
  if (error.code === 'invalid_credentials') {
    return new LoginError(error.code, 'E-Mail-Adresse oder Passwort stimmt nicht');
  }
  if (error.code === 'user_already_exists') {
    return new LoginError(error.code, 'Zu dieser E-Mail-Adresse gibt es schon ein Konto');
  }
  if (error.code === 'weak_password') {
    return new LoginError(error.code, 'Das Passwort braucht mindestens 6 Zeichen');
  }
  return new LoginError(error.code ?? 'login_failed', 'Die Anmeldung hat nicht geklappt');
}

export async function signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  });
  if (error) throw toLoginError(error);
}

export async function signInWithEmail({ email, password }: EmailCredentials): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw toLoginError(error);
}

export async function signUpWithEmail(
  { email, password }: EmailCredentials,
  fullName: string,
): Promise<void> {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) throw toLoginError(error);
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
