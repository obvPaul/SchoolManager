import cors from 'cors';
import express from 'express';
import { env } from './env.js';
import { errorHandler, notFoundHandler } from './lib/errorHandler.js';
import { serveFrontend } from './lib/serveFrontend.js';
import { appointmentsRouter } from './modules/appointments/appointments.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { bookingsRouter } from './modules/bookings/bookings.routes.js';
import { gradesRouter } from './modules/grades/grades.routes.js';
import { healthRouter } from './modules/health/health.routes.js';
import { notificationsRouter } from './modules/notifications/notifications.routes.js';
import { poolsRouter } from './modules/pools/pools.routes.js';
import { subjectsRouter } from './modules/subjects/subjects.routes.js';

export const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

app.use('/api', healthRouter);
app.use('/api', authRouter);
app.use('/api', subjectsRouter);
app.use('/api', notificationsRouter);
app.use('/api', poolsRouter);
app.use('/api', bookingsRouter);
app.use('/api', appointmentsRouter);
app.use('/api', gradesRouter);

app.use('/api', notFoundHandler);
if (env.FRONTEND_DIST) app.use(serveFrontend(env.FRONTEND_DIST));
app.use(errorHandler);
