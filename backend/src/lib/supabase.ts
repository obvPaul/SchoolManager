import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '../env.js';

const serverOptions = {
  auth: { persistSession: false, autoRefreshToken: false },
};

/** Client mit Service-Role-Key. Umgeht RLS, nur für Dinge, die der User selbst nicht darf. */
export const supabaseAdmin: SupabaseClient = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  serverOptions,
);

/** Client im Namen des eingeloggten Users. RLS greift mit seinen Rechten. */
export function supabaseForUser(token: string): SupabaseClient {
  return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    ...serverOptions,
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
}
