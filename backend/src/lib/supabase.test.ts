import { describe, expect, it } from 'vitest';
import { supabaseAdmin, supabaseForUser } from './supabase.js';

describe('supabase clients', () => {
  it('creates an admin client', () => {
    expect(supabaseAdmin.from).toBeTypeOf('function');
  });

  it('creates a new client per user token', () => {
    expect(supabaseForUser('token-a')).not.toBe(supabaseForUser('token-b'));
  });
});
