import type { RequestHandler } from 'express';
import type { Role } from '@shared/auth';
import { AppError } from './AppError.js';

/** Nach requireAuth: lässt nur User mit dieser Rolle durch, sonst 403. */
export function requireRole(role: Role): RequestHandler {
  return (req, _res, next) => {
    if (req.user?.role !== role) {
      throw new AppError(403, 'forbidden', 'Dafür fehlt dir die Berechtigung');
    }
    next();
  };
}
