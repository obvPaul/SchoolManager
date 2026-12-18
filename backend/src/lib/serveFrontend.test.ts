import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { serveFrontend } from './serveFrontend.js';

function appWithDist() {
  const dist = mkdtempSync(path.join(tmpdir(), 'frontend-dist-'));
  writeFileSync(path.join(dist, 'index.html'), '<div id="root"></div>');
  writeFileSync(path.join(dist, 'app.js'), 'console.info(1);');
  const app = express();
  app.use(serveFrontend(dist));
  return app;
}

describe('serveFrontend', () => {
  it('serves built files', async () => {
    const response = await request(appWithDist()).get('/app.js');

    expect(response.status).toBe(200);
    expect(response.text).toContain('console.info');
  });

  it('answers app routes with index.html', async () => {
    const response = await request(appWithDist()).get('/subjects/42');

    expect(response.status).toBe(200);
    expect(response.text).toContain('id="root"');
  });
});
