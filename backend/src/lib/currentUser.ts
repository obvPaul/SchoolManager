import type { Request } from 'express';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { AuthUser } from '../types/express.js';
import { AppError } from './AppError.js';

/** Eingeloggter User und sein Supabase-Client. Nur in Routen hinter requireAuth verwenden. */
export function currentUser(req: Request): { user: AuthUser; db: SupabaseClient } {
  if (!req.user || !req.db) throw new AppError(401, 'unauthorized', 'Bitte melde dich an');
  return { user: req.user, db: req.db };
}
