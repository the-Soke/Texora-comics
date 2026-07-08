import { useQuery } from '@tanstack/react-query';
import { api } from '../services/client';

export function useComics(params?: { genre?: string; query?: string; sort?: 'latest' | 'ranking' }) {
  return useQuery({
    queryKey: ['comics', params],
    queryFn: () => api.getComics(params)
  });
}

export function useComic(slug?: string) {
  return useQuery({
    queryKey: ['comic', slug],
    queryFn: () => api.getComic(slug ?? ''),
    enabled: Boolean(slug)
  });
}

export function useEpisodes(comicId?: string) {
  return useQuery({
    queryKey: ['episodes', comicId],
    queryFn: () => api.getEpisodes(comicId ?? ''),
    enabled: Boolean(comicId)
  });
}

export function useEpisode(id?: string) {
  return useQuery({
    queryKey: ['episode', id],
    queryFn: () => api.getEpisode(id ?? ''),
    enabled: Boolean(id)
  });
}
