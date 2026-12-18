import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { AppError } from './AppError.js';
import { errorHandler } from './errorHandler.js';

function appThatThrows(error: unknown) {
  const app = express();
  app.get('/', () => {
    throw error;
  });
  app.use(errorHandler);
  return app;
}

describe('errorHandler', () => {
  it('turns an AppError into its status and code', async () => {
    const response = await request(
      appThatThrows(new AppError(409, 'conflict', 'Schon vergeben')),
    ).get('/');

    expect(response.status).toBe(409);
    expect(response.body).toEqual({ error: { code: 'conflict', message: 'Schon vergeben' } });
  });

  it('turns a ZodError into 400 validation_error', async () => {
    const result = z.object({ name: z.string() }).safeParse({ name: 1 });
    const response = await request(appThatThrows(result.error)).get('/');

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('validation_error');
    expect(response.body.error.message).toContain('name');
  });

  it('hides unknown errors behind 500', async () => {
    const response = await request(appThatThrows(new Error('secret detail'))).get('/');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: { code: 'internal_error', message: 'Unerwarteter Fehler' },
    });
  });
});
