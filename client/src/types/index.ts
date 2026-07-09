export type Genre = 'Action' | 'Afrofuturism' | 'Comedy' | 'Drama' | 'Fantasy' | 'Horror' | 'Romance' | 'Sci-Fi' | 'Slice of Life';

export interface Comic {
  id: string;
  slug: string;
  title: string;
  creator: string;
  description: string;
  genres: Genre[];
  rating: number;
  views: number;
  subscribers: number;
  status: 'Ongoing' | 'Completed' | 'Hiatus';
  coverGradient: string;
  bannerGradient: string;
  coverImageUrl?: string | null;
  latestEpisodeId: string;
  updatedAt: string;
}

export interface Episode {
  id: string;
  comicId: string;
  number: number;
  title: string;
  summary: string;
  releasedAt: string;
  pages: string[];
  views: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'reader' | 'creator' | 'admin';
  avatarGradient: string;
}

export interface Comment {
  id: string;
  user: string;
  body: string;
  createdAt: string;
}
