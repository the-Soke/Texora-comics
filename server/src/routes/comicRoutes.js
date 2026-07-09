import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { handleUpload, uploadCover, uploadPages } from '../middleware/upload.js';
import {
  createComic,
  createEpisode,
  getComic,
  getEpisode,
  getCurrentUser,
  listComics,
  listComments,
  listEpisodes,
  listGenres,
  listMyComics
} from '../controllers/comicController.js';

export const comicRoutes = Router();

comicRoutes.get('/me', requireAuth, getCurrentUser);
comicRoutes.get('/genres', listGenres);
comicRoutes.get('/comments', listComments);
comicRoutes.get('/comics', listComics);
comicRoutes.get('/comics/mine', requireAuth, requireRole('creator'), listMyComics);
comicRoutes.get('/comics/:slug', getComic);
comicRoutes.get('/comics/:comicId/episodes', listEpisodes);
comicRoutes.get('/episodes/:id', getEpisode);

// Creator-only, file-upload-enabled endpoints
comicRoutes.post(
  '/comics',
  requireAuth,
  requireRole('creator'),
  handleUpload(uploadCover),
  createComic
);

comicRoutes.post(
  '/comics/:comicId/episodes',
  requireAuth,
  requireRole('creator'),
  handleUpload(uploadPages),
  createEpisode
);
