import { Comic, Episode } from '../models/index.js';

export async function listComics(_req, res) {
  const comics = await Comic.findAll({ order: [['createdAt', 'DESC']] });
  res.json(comics);
}

export async function getComic(req, res) {
  const comic = await Comic.findOne({ where: { slug: req.params.slug } });
  if (!comic) return res.status(404).json({ message: 'Comic not found' });
  return res.json(comic);
}

export async function createComic(req, res) {
  const comic = await Comic.create({ ...req.body, creatorId: req.user.id });
  res.status(201).json(comic);
}

export async function listEpisodes(req, res) {
  const episodes = await Episode.findAll({ where: { comicId: req.params.comicId }, order: [['number', 'ASC']] });
  res.json(episodes);
}

export async function getEpisode(req, res) {
  const episode = await Episode.findByPk(req.params.id);
  if (!episode) return res.status(404).json({ message: 'Episode not found' });
  return res.json(episode);
}

export async function createEpisode(req, res) {
  const episode = await Episode.create({ ...req.body, comicId: req.params.comicId });
  res.status(201).json(episode);
}
