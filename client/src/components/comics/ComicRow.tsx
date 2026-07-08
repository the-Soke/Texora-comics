import type { Comic } from '../../types';
import { ComicCard } from './ComicCard';

export function ComicRow({ title, subtitle, comics }: { title: string; subtitle: string; comics: Comic[] }) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 h-9 w-1 rounded-full bg-brand" />
          <div>
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">{title}</h2>
            <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">{subtitle}</p>
          </div>
        </div>
      </div>
      <div className="row-scroll flex gap-4 overflow-x-auto pb-2">
        {comics.map((comic, index) => (
          <div key={comic.id} className="w-[160px] shrink-0">
            <ComicCard comic={comic} rank={index + 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
