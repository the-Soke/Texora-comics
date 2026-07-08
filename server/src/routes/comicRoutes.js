import { Router } from 'express';
import { createComic, createEpisode, getComic, getEpisode, listComics, listEpisodes } from '../controllers/comicController.js';
import { requireAuth } from '../middleware/auth.js';

export const comicRoutes = Router();

comicRoutes.get('/comics', listComics);
comicRoutes.get('/comics/:slug', getComic);
comicRoutes.post('/comics', requireAuth, createComic);
comicRoutes.get('/comics/:comicId/episodes', listEpisodes);
comicRoutes.post('/comics/:comicId/episodes', requireAuth, createEpisode);
comicRoutes.get('/episodes/:id', getEpisode);
