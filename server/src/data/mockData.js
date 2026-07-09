export const genres = ['Action', 'Afrofuturism', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Slice of Life'];

export const comics = [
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
  }
];

export const episodes = comics.flatMap((comic, comicIndex) =>
  Array.from({ length: 3 }, (_, index) => ({
    id: `e${comicIndex * 3 + index + 1}`,
    comicId: comic.id,
    number: index + 1,
    title: ['First Sparks', 'The Turn', 'After Midnight'][index],
    summary: `Episode ${index + 1} of ${comic.title}.`,
    releasedAt: `2026-07-0${Math.max(1, 7 - index)}`,
    views: 24000 + comicIndex * 5100 + index * 1300,
    pages: [comic.bannerGradient, comic.coverGradient, 'linear-gradient(160deg,#111827 0%,#E05626 100%)']
  }))
);

export const currentUser = {
  id: 'dev-user',
  name: 'Texora Creator',
  email: 'creator@texora.dev',
  role: 'creator',
  avatarGradient: 'linear-gradient(160deg,#E05626,#0D9488)'
};

export const comments = [
  { id: 'cm1', user: 'Amara', body: 'The panel pacing in this episode is excellent.', createdAt: '2h ago' },
  { id: 'cm2', user: 'Tunde', body: 'That final reveal got me. Subscribed immediately.', createdAt: '6h ago' }
];
