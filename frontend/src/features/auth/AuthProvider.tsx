import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Profile, Role } from '@shared/auth';
import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { AuthContext, type AuthState } from './AuthContext';
import { signOut } from './providers';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);

  const loadProfile = useCallback(async (signedIn: boolean) => {
    setProfile(signedIn ? await api.get<Profile>('/me').catch(() => null) : null);
    setLoading(false);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => loadProfile(Boolean(data.session)));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') void loadProfile(Boolean(session));
    });
    return () => data.subscription.unsubscribe();
  }, [loadProfile]);

  const value = useMemo<AuthState>(
    () => ({
      loading,
      profile,
      role: profile?.role ?? null,
      chooseRole: async (role: Role) => {
        setProfile(await api.patch<Profile>('/me/role', { role }));
      },
      logout: async () => {
        await signOut();
        setProfile(null);
      },
    }),
    [loading, profile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
