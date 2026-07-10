import { Link } from 'react-router-dom';
import type { Episode } from '../../types';

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <Link to={`/reader/${episode.id}`} className="flex flex-col gap-3 rounded-xl border border-base-border bg-base-panel p-3 transition hover:border-brand/50 sm:flex-row sm:gap-4">
      <div className="aspect-video w-full shrink-0 rounded-lg sm:h-20 sm:w-28" style={{ background: episode.pages[0] }} />
      <div className="min-w-0">
        <p className="font-semibold text-neutral-950 dark:text-white">Episode {episode.number}: {episode.title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">{episode.summary}</p>
        <p className="mt-2 text-xs text-neutral-500">{episode.views.toLocaleString()} views</p>
      </div>
    </Link>
  );
}
