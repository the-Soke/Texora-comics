import type { Comic, Comment, Episode, Genre, User } from '../types';

export const genres: Genre[] = ['Action', 'Afrofuturism', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Slice of Life'];

export const comics: Comic[] = [
  {
    id: 'c1',
    slug: 'danfo-chronicles',
    title: 'Danfo Chronicles',
    creator: 'Lagos Comics',
    description: 'A fearless conductor discovers that every bus route in Lagos is a portal to an older, stranger city.',
    genres: ['Action', 'Comedy', 'Fantasy'],
    rating: 4.8,
    views: 982300,
    subscribers: 42100,
    status: 'Ongoing',
    coverGradient: 'linear-gradient(160deg,#E05626 0%,#7a2210 100%)',
    bannerGradient: 'radial-gradient(circle at 25% 30%, rgba(224,86,38,.6), transparent 45%), linear-gradient(135deg,#2a1230,#150a1a)',
    latestEpisodeId: 'e1',
    updatedAt: '2026-07-07'
  },
  {
    id: 'c2',
    slug: 'iron-griot',
    title: 'Iron Griot',
    creator: 'Nairobi Studios',
    description: 'A cybernetic storyteller safeguards forbidden history from a city that deletes memories for profit.',
    genres: ['Afrofuturism', 'Sci-Fi', 'Drama'],
    rating: 4.7,
    views: 774100,
    subscribers: 31800,
    status: 'Ongoing',
    coverGradient: 'linear-gradient(160deg,#0D9488 0%,#0b3f3a 100%)',
    bannerGradient: 'radial-gradient(circle at 75% 40%, rgba(20,184,166,.5), transparent 45%), linear-gradient(135deg,#083344,#111827)',
    latestEpisodeId: 'e4',
    updatedAt: '2026-07-06'
  },
  {
    id: 'c3',
    slug: 'zamani-rising',
    title: 'Zamani Rising',
    creator: 'Accra Ink',
    description: 'Ancient spirits and young engineers race to stop a golden machine beneath the Sahara.',
    genres: ['Fantasy', 'Afrofuturism'],
    rating: 4.9,
    views: 1102000,
    subscribers: 56200,
    status: 'Ongoing',
    coverGradient: 'linear-gradient(160deg,#F59E0B 0%,#7a4d05 100%)',
    bannerGradient: 'radial-gradient(circle at 35% 45%, rgba(245,158,11,.55), transparent 50%), linear-gradient(135deg,#451a03,#111827)',
    latestEpisodeId: 'e7',
    updatedAt: '2026-07-05'
  },
  {
    id: 'c4',
    slug: 'sahara-drift',
    title: 'Sahara Drift',
    creator: 'Desert Frame',
    description: 'Smugglers, racers, and weather witches compete in the last legal drift tournament.',
    genres: ['Action', 'Sci-Fi'],
    rating: 4.5,
    views: 512900,
    subscribers: 17700,
    status: 'Completed',
    coverGradient: 'linear-gradient(160deg,#6D28D9 0%,#2e0f5c 100%)',
    bannerGradient: 'radial-gradient(circle at 70% 50%, rgba(109,40,217,.5), transparent 45%), linear-gradient(135deg,#1e1b4b,#111827)',
    latestEpisodeId: 'e10',
    updatedAt: '2026-07-04'
  },
  {
    id: 'c5',
    slug: 'ubuntu-squad',
    title: 'Ubuntu Squad',
    creator: 'Cape Collective',
    description: 'A found family of teen heroes fights neighborhood problems before they become cosmic ones.',
    genres: ['Action', 'Slice of Life', 'Comedy'],
    rating: 4.6,
    views: 659000,
    subscribers: 23900,
    status: 'Ongoing',
    coverGradient: 'linear-gradient(160deg,#059669 0%,#012e21 100%)',
    bannerGradient: 'radial-gradient(circle at 25% 35%, rgba(5,150,105,.55), transparent 45%), linear-gradient(135deg,#064e3b,#111827)',
    latestEpisodeId: 'e13',
    updatedAt: '2026-07-03'
  },
  {
    id: 'c6',
    slug: 'nyota-nights',
    title: 'Nyota Nights',
    creator: 'Mombasa Moon',
    description: 'A singer with a star in her throat uncovers a romance written across constellations.',
    genres: ['Romance', 'Fantasy', 'Drama'],
    rating: 4.4,
    views: 341800,
    subscribers: 14100,
    status: 'Hiatus',
    coverGradient: 'linear-gradient(160deg,#DB2777 0%,#5c0f34 100%)',
    bannerGradient: 'radial-gradient(circle at 65% 35%, rgba(219,39,119,.5), transparent 45%), linear-gradient(135deg,#500724,#111827)',
    latestEpisodeId: 'e16',
    updatedAt: '2026-07-02'
  }
];

export const episodes: Episode[] = comics.flatMap((comic, comicIndex) =>
  Array.from({ length: 3 }, (_, index) => ({
    id: `e${comicIndex * 3 + index + 1}`,
    comicId: comic.id,
    number: index + 1,
    title: ['First Sparks', 'The Turn', 'After Midnight'][index],
    summary: `Episode ${index + 1} of ${comic.title}.`,
    releasedAt: `2026-07-0${Math.max(1, 7 - index)}`,
    views: 24000 + comicIndex * 5100 + index * 1300,
    pages: [
      comic.bannerGradient,
      comic.coverGradient,
      'linear-gradient(160deg,#111827 0%,#E05626 100%)'
    ]
  }))
);

export const currentUser: User = {
  id: 'u1',
  name: 'Kesi Bright',
  email: 'kesi@example.com',
  role: 'creator',
  avatarGradient: 'linear-gradient(160deg,#E05626,#0D9488)'
};

export const comments: Comment[] = [
  { id: 'cm1', user: 'Amara', body: 'The panel pacing in this episode is excellent.', createdAt: '2h ago' },
  { id: 'cm2', user: 'Tunde', body: 'That final reveal got me. Subscribed immediately.', createdAt: '6h ago' }
];
