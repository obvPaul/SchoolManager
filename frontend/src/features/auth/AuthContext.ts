import { createContext } from 'react';
import type { Profile, Role } from '@shared/auth';

export type AuthState = {
  /** true, bis Sitzung und Profil geladen sind. */
  loading: boolean;
  /** null, solange niemand angemeldet ist. */
  profile: Profile | null;
  role: Role | null;
  chooseRole: (role: Role) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthState | null>(null);
