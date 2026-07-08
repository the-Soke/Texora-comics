import type { Comic, Comment, Episode, Genre, User } from '../types';
import { comics, comments, currentUser, episodes, genres } from './mockData';

const API_MODE = import.meta.env.VITE_API_MODE ?? 'mock';
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

const wait = (ms = 250) => new Promise((resolve) => window.setTimeout(resolve, ms));

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export const api = {
  async getComics(params?: { genre?: string; query?: string; sort?: 'latest' | 'ranking' }): Promise<Comic[]> {
    if (API_MODE === 'api') return request<Comic[]>(`/comics`);
    await wait();
    let result = [...comics];
    if (params?.genre) result = result.filter((comic) => comic.genres.includes(params.genre as Genre));
    if (params?.query) {
      const query = params.query.toLowerCase();
      result = result.filter((comic) => `${comic.title} ${comic.creator} ${comic.description}`.toLowerCase().includes(query));
    }
    if (params?.sort === 'latest') result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    if (params?.sort === 'ranking') result.sort((a, b) => b.rating - a.rating || b.views - a.views);
    return result;
  },
  async getComic(slug: string): Promise<Comic | undefined> {
    if (API_MODE === 'api') return request<Comic>(`/comics/${slug}`);
    await wait();
    return comics.find((comic) => comic.slug === slug);
  },
  async getEpisodes(comicId: string): Promise<Episode[]> {
    if (API_MODE === 'api') return request<Episode[]>(`/comics/${comicId}/episodes`);
    await wait();
    return episodes.filter((episode) => episode.comicId === comicId);
  },
  async getEpisode(id: string): Promise<Episode | undefined> {
    if (API_MODE === 'api') return request<Episode>(`/episodes/${id}`);
    await wait();
    return episodes.find((episode) => episode.id === id);
  },
  async getGenres(): Promise<Genre[]> {
    if (API_MODE === 'api') return request<Genre[]>('/genres');
    await wait(100);
    return genres;
  },
  async getUser(): Promise<User> {
    if (API_MODE === 'api') return request<User>('/me');
    await wait(100);
    return currentUser;
  },
  async getComments(): Promise<Comment[]> {
    if (API_MODE === 'api') return request<Comment[]>('/comments');
    await wait(100);
    return comments;
  }
};
