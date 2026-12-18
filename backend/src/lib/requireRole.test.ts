import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import type { Role } from '@shared/auth';
import { errorHandler } from './errorHandler.js';
import { requireRole } from './requireRole.js';

function appWithRole(role: Role | null) {
  const app = express();
  app.use((req, _res, next) => {
    req.user = { id: 'u1', role, fullName: 'Lena Bauer' };
    next();
  });
  app.get('/', requireRole('teacher'), (_req, res) => {
    res.json({ data: 'ok' });
  });
  app.use(errorHandler);
  return app;
}

describe('requireRole', () => {
  it('lets the matching role through', async () => {
    const response = await request(appWithRole('teacher')).get('/');

    expect(response.status).toBe(200);
  });

  it('answers 403 for the wrong role', async () => {
    const response = await request(appWithRole('student')).get('/');

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('forbidden');
  });

  it('answers 403 while no role is chosen', async () => {
    const response = await request(appWithRole(null)).get('/');

    expect(response.status).toBe(403);
  });
});
