import path from 'node:path';
import express, { Router } from 'express';

/**
 * Liefert die gebaute Oberfläche (frontend/dist) aus. Alle Pfade außerhalb von /api bekommen
 * index.html, damit React Router auch beim Neuladen von z. B. /subjects/1 greift.
 */
export function serveFrontend(distDir: string): Router {
  const root = path.resolve(distDir);
  const router = Router();
  router.use(express.static(root, { index: false, maxAge: '1h' }));
  router.get('/{*path}', (_req, res) => {
    res.sendFile(path.join(root, 'index.html'));
  });
  return router;
}
