import type { z } from 'zod';

/** Prüft einen Wert gegen ein zod-Schema. Wirft einen ZodError, den der errorHandler zu 400 macht. */
export function validate<T extends z.ZodType>(schema: T, value: unknown): z.infer<T> {
  return schema.parse(value);
}
