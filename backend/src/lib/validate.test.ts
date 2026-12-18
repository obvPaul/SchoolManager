import { describe, expect, it } from 'vitest';
import { z, ZodError } from 'zod';
import { validate } from './validate.js';

const schema = z.object({ title: z.string().min(1) });

describe('validate', () => {
  it('returns the parsed value', () => {
    expect(validate(schema, { title: 'Mathematik', extra: true })).toEqual({ title: 'Mathematik' });
  });

  it('throws a ZodError for invalid input', () => {
    expect(() => validate(schema, { title: '' })).toThrow(ZodError);
  });
});
