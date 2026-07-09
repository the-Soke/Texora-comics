import { Comic, Episode, User } from '../models/index.js';
import { comics as mockComics, comments, currentUser, episodes as mockEpisodes, genres } from '../data/mockData.js';

function serializeComic(comic) {
  const plain = comic.get({ plain: true });
  const latestEpisode = plain.Episodes?.[0];

  return {
    ...plain,
    creator: plain.creator?.name ?? 'Texora Creator',
    subscribers: plain.subscribers ?? 0,
    latestEpisodeId: latestEpisode?.id ?? '',
    coverGradient: plain.coverImageUrl ? `url("${plain.coverImageUrl}") center / cover` : plain.coverGradient,
    bannerGradient: plain.coverImageUrl ? `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.45)), url("${plain.coverImageUrl}") center / cover` : plain.bannerGradient,
    updatedAt: plain.updatedAt?.toISOString?.().slice(0, 10) ?? plain.updatedAt
  };
}

export async function listComics(req, res) {
  if (!req.app.locals.dbReady) return res.json(mockComics);

  const comics = await Comic.findAll({
    include: [
      { model: User, as: 'creator', attributes: ['id', 'name'] },
      { model: Episode, attributes: ['id', 'releasedAt'], separate: true, limit: 1, order: [['releasedAt', 'DESC']] }
    ],
    order: [['createdAt', 'DESC']]
  });
  res.json(comics.map(serializeComic));
}

export async function listMyComics(req, res) {
  if (!req.app.locals.dbReady) return res.json(mockComics);

  const comics = await Comic.findAll({
    where: { creatorId: req.user.id },
    include: [
      { model: User, as: 'creator', attributes: ['id', 'name'] },
      { model: Episode, attributes: ['id', 'releasedAt'], separate: true, limit: 1, order: [['releasedAt', 'DESC']] }
    ],
    order: [['createdAt', 'DESC']]
  });
  res.json(comics.map(serializeComic));
}

export async function getComic(req, res) {
  if (!req.app.locals.dbReady) {
    const comic = mockComics.find((item) => item.slug === req.params.slug);
    if (!comic) return res.status(404).json({ message: 'Comic not found' });
    return res.json(comic);
  }

  const comic = await Comic.findOne({
    where: { slug: req.params.slug },
    include: [
      { model: User, as: 'creator', attributes: ['id', 'name'] },
      { model: Episode, attributes: ['id', 'releasedAt'], separate: true, limit: 1, order: [['releasedAt', 'DESC']] }
    ]
  });
  if (!comic) return res.status(404).json({ message: 'Comic not found' });
  return res.json(serializeComic(comic));
}

export async function createComic(req, res) {
  if (!req.app.locals.dbReady) return res.status(503).json({ message: 'Database is unavailable' });

  // req.user is set by requireAuth; requireRole('creator') ensures only creators reach here
  const { title, slug, description, genres, status } = req.body;
  if (!title || !slug) {
    return res.status(400).json({ message: 'title and slug are required' });
  }

  const normalizedSlug = slug.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!normalizedSlug) {
    return res.status(400).json({ message: 'slug must contain letters or numbers' });
  }

  const existingComic = await Comic.findOne({ where: { slug: normalizedSlug } });
  if (existingComic) {
    return res.status(409).json({ message: 'A comic with this slug already exists' });
  }

  const coverImageUrl = req.file?.cloudinaryUrl ?? null;
  const parsedGenres = Array.isArray(genres)
    ? genres
    : String(genres ?? '')
      .split(',')
      .map((genre) => genre.trim())
      .filter(Boolean);

  const comic = await Comic.create({
    title,
    slug: normalizedSlug,
    description: description || 'No description yet.',
    genres: parsedGenres.length > 0 ? parsedGenres : ['Action'],
    status: status || 'Ongoing',
    coverGradient: 'linear-gradient(160deg,#E05626 0%,#0D9488 100%)',
    bannerGradient: 'radial-gradient(circle at 25% 30%, rgba(224,86,38,.55), transparent 45%), linear-gradient(135deg,#111827,#0f172a)',
    coverImageUrl,
    creatorId: req.user.id
  });

  const created = await Comic.findByPk(comic.id, {
    include: [{ model: User, as: 'creator', attributes: ['id', 'name'] }]
  });
  res.status(201).json(serializeComic(created));
}

export async function listEpisodes(req, res) {
  if (!req.app.locals.dbReady) {
    return res.json(mockEpisodes.filter((episode) => episode.comicId === req.params.comicId));
  }

  const episodes = await Episode.findAll({ where: { comicId: req.params.comicId }, order: [['number', 'ASC']] });
  res.json(episodes);
}

export async function getEpisode(req, res) {
  if (!req.app.locals.dbReady) {
    const episode = mockEpisodes.find((item) => item.id === req.params.id);
    if (!episode) return res.status(404).json({ message: 'Episode not found' });
    return res.json(episode);
  }

  const episode = await Episode.findByPk(req.params.id);
  if (!episode) return res.status(404).json({ message: 'Episode not found' });
  return res.json(episode);
}

export async function createEpisode(req, res) {
  if (!req.app.locals.dbReady) return res.status(503).json({ message: 'Database is unavailable' });

  // Confirm the requesting creator actually owns this comic before letting them add pages to it
  const comic = await Comic.findByPk(req.params.comicId);
  if (!comic) return res.status(404).json({ message: 'Comic not found' });
  if (comic.creatorId !== req.user.id) {
    return res.status(403).json({ message: 'You do not own this comic' });
  }

  const { title, number, summary, releasedAt } = req.body;
  if (!title || !number) {
    return res.status(400).json({ message: 'title and number are required' });
  }

  const files = req.files ?? [];
  if (files.length === 0) {
    return res.status(400).json({ message: 'At least one page image is required' });
  }

  // Preserve upload order as page order
  const pageUrls = files
    .sort((a, b) => a.originalname.localeCompare(b.originalname, undefined, { numeric: true }))
    .map((file) => file.cloudinaryUrl);

  if (pageUrls.some((url) => !url)) {
    return res.status(400).json({ message: 'One or more pages failed to upload' });
  }

  const duplicateNumber = await Episode.findOne({
    where: {
      comicId: req.params.comicId,
      number: Number(number)
    }
  });
  if (duplicateNumber) {
    return res.status(409).json({ message: 'This comic already has an episode with that number' });
  }

  const episode = await Episode.create({
    title,
    number: Number(number),
    summary: summary || '',
    pages: pageUrls,
    comicId: req.params.comicId,
    releasedAt: releasedAt || new Date()
  });

  res.status(201).json(episode);
}

export async function listGenres(_req, res) {
  res.json(genres);
}

export async function getCurrentUser(req, res) {
  if (!req.app.locals.dbReady) return res.json(currentUser);

  const user = await User.findByPk(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarGradient: 'linear-gradient(160deg,#E05626,#0D9488)'
  });
}

export async function listComments(_req, res) {
  res.json(comments);
}
