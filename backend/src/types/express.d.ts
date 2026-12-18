import type { SupabaseClient } from '@supabase/supabase-js';
import type { Role } from '@shared/auth';

export type AuthUser = {
  id: string;
  role: Role | null;
  fullName: string | null;
};

declare global {
  namespace Express {
    interface Request {
      /** Gesetzt von requireAuth. */
      user?: AuthUser;
      /** Supabase-Client im Namen des Users, RLS greift. Gesetzt von requireAuth. */
      db?: SupabaseClient;
    }
  }
}
