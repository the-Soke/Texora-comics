import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { authRoutes } from './routes/authRoutes.js';
import { comicRoutes } from './routes/comicRoutes.js';

export const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api', comicRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});
