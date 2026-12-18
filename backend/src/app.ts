import cors from 'cors';
import express from 'express';
import { env } from './env.js';
import { errorHandler, notFoundHandler } from './lib/errorHandler.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { healthRouter } from './modules/health/health.routes.js';

export const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

app.use('/api', healthRouter);
app.use('/api', authRouter);

app.use('/api', notFoundHandler);
app.use(errorHandler);
