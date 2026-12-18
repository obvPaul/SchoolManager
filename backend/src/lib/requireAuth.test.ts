import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockQuery, type MockSupabase } from '../test/supabaseMock.js';
import { errorHandler } from './errorHandler.js';
import { requireAuth } from './requireAuth.js';
import { supabaseAdmin } from './supabase.js';

vi.mock('./supabase.js', async () => {
  const { mockSupabase } = await import('../test/supabaseMock.js');
  return { supabaseAdmin: mockSupabase(), supabaseForUser: vi.fn(() => ({})) };
});

const admin = supabaseAdmin as MockSupabase;

const app = express();
app.get('/', requireAuth, (req, res) => {
  res.json({ data: req.user });
});
app.use(errorHandler);

beforeEach(() => {
  vi.clearAllMocks();
});

describe('requireAuth', () => {
  it('answers 401 without token', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('unauthorized');
    expect(admin.auth.getUser).not.toHaveBeenCalled();
  });

  it('answers 401 for an invalid token', async () => {
    admin.auth.getUser.mockResolvedValue({ data: { user: null }, error: new Error('bad jwt') });

    const response = await request(app).get('/').set('Authorization', 'Bearer broken');

    expect(response.status).toBe(401);
    expect(admin.auth.getUser).toHaveBeenCalledWith('broken');
  });

  it('answers 401 when the profile is missing', async () => {
    admin.auth.getUser.mockResolvedValue({ data: { user: { id: 'u1' } }, error: null });
    admin.from.mockReturnValue(mockQuery({ data: null, error: null }));

    const response = await request(app).get('/').set('Authorization', 'Bearer valid');

    expect(response.status).toBe(401);
  });

  it('sets req.user for a valid token', async () => {
    admin.auth.getUser.mockResolvedValue({ data: { user: { id: 'u1' } }, error: null });
    const profiles = mockQuery({
      data: { id: 'u1', full_name: 'Lena Bauer', role: 'student' },
      error: null,
    });
    admin.from.mockReturnValue(profiles);

    const response = await request(app).get('/').set('Authorization', 'Bearer valid');

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({ id: 'u1', role: 'student', fullName: 'Lena Bauer' });
    expect(profiles.eq).toHaveBeenCalledWith('id', 'u1');
  });
});
