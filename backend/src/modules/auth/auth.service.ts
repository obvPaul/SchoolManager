import type { SupabaseClient } from '@supabase/supabase-js';
import type { Profile, Role } from '@shared/auth';
import { AppError } from '../../lib/AppError.js';

type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: Role | null;
  created_at: string;
  updated_at: string;
};

const profileColumns = 'id, full_name, email, role, created_at, updated_at';

function toProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Eigenes Profil. Läuft mit dem Admin-Client, weil die E-Mail für User nicht lesbar ist. */
export async function getProfile(db: SupabaseClient, userId: string): Promise<Profile> {
  const { data, error } = await db
    .from('profiles')
    .select(profileColumns)
    .eq('id', userId)
    .maybeSingle<ProfileRow>();
  if (error) throw error;
  if (!data) throw new AppError(404, 'profile_not_found', 'Profil nicht gefunden');
  return toProfile(data);
}

/** Setzt die Rolle beim ersten Login. Ist sie schon gesetzt, gibt es 409. */
export async function setRole(db: SupabaseClient, userId: string, role: Role): Promise<Profile> {
  const { data, error } = await db
    .from('profiles')
    .update({ role })
    .eq('id', userId)
    .is('role', null)
    .select(profileColumns)
    .maybeSingle<ProfileRow>();
  if (error) throw error;
  if (!data) throw new AppError(409, 'role_already_set', 'Deine Rolle ist schon festgelegt');
  return toProfile(data);
}
