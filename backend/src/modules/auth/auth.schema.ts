import { z } from 'zod';

export const roleSchema = z.enum(['teacher', 'student']);

export const setRoleSchema = z.object({
  role: roleSchema,
});
