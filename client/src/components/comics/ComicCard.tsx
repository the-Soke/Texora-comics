import { Link } from 'react-router-dom';
import type { Comic } from '../../types';
import { Rating } from '../common/Rating';

export function ComicCard({ comic, rank }: { comic: Comic; rank?: number }) {
  return (
    <Link to={`/comics/${comic.slug}`} className="group block min-w-0">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-black/5 shadow-sm transition group-hover:-translate-y-1 dark:border-white/5" style={{ background: comic.coverGradient }}>
        {comic.coverImageUrl && <img src={comic.coverImageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        {rank && <span className="absolute left-2 top-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-bold text-white">{rank}</span>}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/65 to-transparent p-3">
          <p className="font-display text-lg font-extrabold leading-tight text-white drop-shadow">{comic.title}</p>
        </div>
      </div>
      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-neutral-900 transition group-hover:text-brand dark:text-neutral-100">{comic.title}</p>
          <p className="truncate text-xs text-neutral-600 dark:text-neutral-400">{comic.creator}</p>
        </div>
        <Rating value={comic.rating} />
      </div>
    </Link>
  );
}
