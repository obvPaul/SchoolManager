import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { app } from '../../app.js';
import { supabaseAdmin } from '../../lib/supabase.js';
import { mockQuery, type MockSupabase } from '../../test/supabaseMock.js';

vi.mock('../../lib/supabase.js', async () => {
  const { mockSupabase } = await import('../../test/supabaseMock.js');
  return { supabaseAdmin: mockSupabase(), supabaseForUser: vi.fn(() => ({})) };
});

const admin = supabaseAdmin as MockSupabase;

const row = {
  id: 'u1',
  full_name: 'Lena Bauer',
  email: 'lena@schule.at',
  role: null as string | null,
  created_at: '2026-12-18T08:00:00.000Z',
  updated_at: '2026-12-18T08:00:00.000Z',
};

/** Simuliert die Tabelle profiles mit einer Zeile, deren Rolle sich nur einmal setzen lässt. */
function fakeProfilesTable() {
  admin.from.mockImplementation(() => {
    const query = mockQuery({ data: row, error: null });
    query.update.mockImplementation(({ role }: { role: string }) => {
      const updated = row.role === null ? { ...row, role } : null;
      if (updated) row.role = role;
      return mockQuery({ data: updated, error: null });
    });
    return query;
  });
}

function asUser(test: request.Test) {
  return test.set('Authorization', 'Bearer valid');
}

beforeEach(() => {
  vi.clearAllMocks();
  row.role = null;
  admin.auth.getUser.mockResolvedValue({ data: { user: { id: 'u1' } }, error: null });
  fakeProfilesTable();
});

describe('GET /api/me', () => {
  it('returns the own profile', async () => {
    const response = await asUser(request(app).get('/api/me'));

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({ id: 'u1', fullName: 'Lena Bauer', role: null });
  });

  it('answers 401 without token', async () => {
    const response = await request(app).get('/api/me');

    expect(response.status).toBe(401);
  });
});

describe('PATCH /api/me/role', () => {
  it('sets the role once and rejects the second time', async () => {
    const first = await asUser(request(app).patch('/api/me/role').send({ role: 'student' }));
    const second = await asUser(request(app).patch('/api/me/role').send({ role: 'teacher' }));

    expect(first.status).toBe(200);
    expect(first.body.data.role).toBe('student');
    expect(second.status).toBe(409);
    expect(second.body.error.code).toBe('role_already_set');
  });

  it('answers 400 for an unknown role', async () => {
    const response = await asUser(request(app).patch('/api/me/role').send({ role: 'admin' }));

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('validation_error');
  });
});
