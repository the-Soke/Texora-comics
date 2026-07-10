import type { Comic, Comment, Episode, Genre, User } from '../types';
import { comics, comments, currentUser, episodes, genres } from './mockData';

const API_MODE = import.meta.env.VITE_API_MODE ?? 'mock';
const DEFAULT_API_URL = import.meta.env.PROD ? `${window.location.origin}/api` : 'http://localhost:4000/api';
const CONFIGURED_API_URL = import.meta.env.VITE_API_URL ?? DEFAULT_API_URL;
const TOKEN_KEY = 'texora_token';

const wait = (ms = 250) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeApiUrl(value: string) {
  const trimmed = value.trim().replace(/\/$/, '');

  try {
    const url = new URL(trimmed, window.location.origin);
    const apiIndex = url.pathname.indexOf('/api');
    if (apiIndex >= 0) {
      url.pathname = url.pathname.slice(0, apiIndex + 4);
    } else {
      url.pathname = `${url.pathname.replace(/\/$/, '')}/api`;
    }
    url.search = '';
    url.hash = '';
    return url.toString().replace(/\/$/, '');
  } catch {
    return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
  }
}

const API_URL = normalizeApiUrl(CONFIGURED_API_URL);

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch {
    throw new Error('Could not reach the Texora API. Check the deployed API URL and CORS settings.');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => undefined);
    if (response.status === 404) {
      throw new Error(`API route not found: ${API_URL}${path}. Check VITE_API_URL on Render.`);
    }
    throw new Error(body?.message ?? `Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

async function jsonRequest<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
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
  async getMyComics(): Promise<Comic[]> {
    if (API_MODE === 'api') return request<Comic[]>('/comics/mine');
    await wait();
    return comics;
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
  },
  async login(payload: { email: string; password: string }): Promise<{ token: string; user: User }> {
    if (API_MODE === 'api') return jsonRequest('/auth/login', payload);
    await wait(100);
    return { token: 'mock-token', user: currentUser };
  },
  async register(payload: { name: string; email: string; password: string; role: 'reader' | 'creator' }): Promise<{ token: string; user: User }> {
    if (API_MODE === 'api') return jsonRequest('/auth/register', payload);
    await wait(100);
    return { token: 'mock-token', user: { ...currentUser, ...payload, avatarGradient: currentUser.avatarGradient } };
  },
  async createComic(formData: FormData): Promise<Comic> {
    if (API_MODE === 'api') return request<Comic>('/comics', { method: 'POST', body: formData });
    await wait();
    return comics[0];
  },
  async uploadEpisode(comicId: string, formData: FormData): Promise<Episode> {
    if (API_MODE === 'api') return request<Episode>(`/comics/${comicId}/episodes`, { method: 'POST', body: formData });
    await wait();
    return episodes[0];
  }
};

export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY)
};
