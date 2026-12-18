import { Router } from 'express';
import { currentUser } from '../../lib/currentUser.js';
import { requireAuth } from '../../lib/requireAuth.js';
import { supabaseAdmin } from '../../lib/supabase.js';
import { validate } from '../../lib/validate.js';
import { setRoleSchema } from './auth.schema.js';
import { getProfile, setRole } from './auth.service.js';

export const authRouter = Router();

authRouter.get('/me', requireAuth, async (req, res) => {
  const { user } = currentUser(req);
  res.json({ data: await getProfile(supabaseAdmin, user.id) });
});

authRouter.patch('/me/role', requireAuth, async (req, res) => {
  const { user } = currentUser(req);
  const { role } = validate(setRoleSchema, req.body);
  res.json({ data: await setRole(supabaseAdmin, user.id, role) });
});
