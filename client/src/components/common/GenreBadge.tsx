import { Link } from 'react-router-dom';

export function GenreBadge({ genre }: { genre: string }) {
  return (
    <Link to={`/genre/${encodeURIComponent(genre)}`} className="rounded-full bg-base-raised px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:text-brand dark:text-neutral-200">
      {genre}
    </Link>
  );
}
