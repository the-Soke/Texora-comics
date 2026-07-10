import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { authRoutes } from './routes/authRoutes.js';
import { comicRoutes } from './routes/comicRoutes.js';

export const app = express();

const allowedOrigins = new Set([
  ...env.clientUrls,
  'http://localhost:5173',
  'http://127.0.0.1:5173'
].map((origin) => origin.replace(/\/$/, '')));

app.use(cors({
  origin(origin, callback) {
    const normalizedOrigin = origin?.replace(/\/$/, '');
    if (!normalizedOrigin || allowedOrigins.has(normalizedOrigin)) return callback(null, true);
    return callback(new Error(`CORS blocked origin: ${origin}`));
  }
}));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api', comicRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});
