import type { RequestHandler } from 'express';
import type { Role } from '@shared/auth';
import { AppError } from './AppError.js';
import { supabaseAdmin, supabaseForUser } from './supabase.js';

function readBearerToken(header: string | undefined): string | null {
  const match = header?.match(/^Bearer (.+)$/);
  return match?.[1] ?? null;
}

/** Prüft das Supabase-Token und setzt req.user und req.db. Ohne gültiges Token 401. */
export const requireAuth: RequestHandler = async (req, _res, next) => {
  const token = readBearerToken(req.headers.authorization);
  if (!token) throw new AppError(401, 'unauthorized', 'Bitte melde dich an');

  const { data: auth, error: authError } = await supabaseAdmin.auth.getUser(token);
  if (authError || !auth.user)
    throw new AppError(401, 'unauthorized', 'Die Anmeldung ist abgelaufen');

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, full_name, role')
    .eq('id', auth.user.id)
    .maybeSingle();
  if (profileError) throw profileError;
  if (!profile) throw new AppError(401, 'unauthorized', 'Zu diesem Login gibt es kein Profil');

  req.user = { id: profile.id, role: profile.role as Role | null, fullName: profile.full_name };
  req.db = supabaseForUser(token);
  next();
};
