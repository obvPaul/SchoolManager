import { describe, expect, it } from 'vitest';
import { AppError } from '../../lib/AppError.js';
import { mockQuery, mockSupabase } from '../../test/supabaseMock.js';
import { getProfile, setRole } from './auth.service.js';

const row = {
  id: 'u1',
  full_name: 'Lena Bauer',
  email: 'lena@schule.at',
  role: null,
  created_at: '2026-12-18T08:00:00.000Z',
  updated_at: '2026-12-18T08:00:00.000Z',
};

describe('getProfile', () => {
  it('returns the profile in camelCase', async () => {
    const db = mockSupabase({ profiles: mockQuery({ data: row, error: null }) });

    await expect(getProfile(db, 'u1')).resolves.toEqual({
      id: 'u1',
      fullName: 'Lena Bauer',
      email: 'lena@schule.at',
      role: null,
      createdAt: '2026-12-18T08:00:00.000Z',
      updatedAt: '2026-12-18T08:00:00.000Z',
    });
  });

  it('throws 404 when there is no profile', async () => {
    const db = mockSupabase({ profiles: mockQuery({ data: null, error: null }) });

    await expect(getProfile(db, 'u1')).rejects.toMatchObject({
      status: 404,
      code: 'profile_not_found',
    });
  });
});

describe('setRole', () => {
  it('sets the role while it is still empty', async () => {
    const profiles = mockQuery({ data: { ...row, role: 'teacher' }, error: null });
    const db = mockSupabase({ profiles });

    const profile = await setRole(db, 'u1', 'teacher');

    expect(profile.role).toBe('teacher');
    expect(profiles.update).toHaveBeenCalledWith({ role: 'teacher' });
    expect(profiles.is).toHaveBeenCalledWith('role', null);
  });

  it('throws 409 when the role is already set', async () => {
    const db = mockSupabase({ profiles: mockQuery({ data: null, error: null }) });

    const error = await setRole(db, 'u1', 'student').catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(AppError);
    expect(error).toMatchObject({ status: 409, code: 'role_already_set' });
  });

  it('passes database errors on', async () => {
    const dbError = new Error('connection lost');
    const db = mockSupabase({ profiles: mockQuery({ data: null, error: dbError }) });

    await expect(setRole(db, 'u1', 'student')).rejects.toBe(dbError);
  });
});
