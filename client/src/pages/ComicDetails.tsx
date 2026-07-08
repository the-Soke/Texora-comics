import { useParams } from 'react-router-dom';
import { EpisodeCard } from '../components/comics/EpisodeCard';
import { GenreBadge } from '../components/common/GenreBadge';
import { Rating } from '../components/common/Rating';
import { CommentSection } from '../components/common/CommentSection';
import { EmptyState } from '../components/common/EmptyState';
import { useComic, useEpisodes } from '../hooks/useComics';

export default function ComicDetails() {
  const { slug } = useParams();
  const { data: comic } = useComic(slug);
  const { data: episodes = [] } = useEpisodes(comic?.id);

  if (!comic) return <EmptyState title="Comic not found" message="This story may have moved or is still being inked." />;

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-base-border bg-base-panel">
        <div className="h-56" style={{ background: comic.bannerGradient }} />
        <div className="p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="font-display text-3xl font-extrabold">{comic.title}</h1>
              <p className="mt-2 max-w-3xl text-neutral-600 dark:text-neutral-300">{comic.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{comic.genres.map((genre) => <GenreBadge key={genre} genre={genre} />)}</div>
            </div>
            <Rating value={comic.rating} />
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Episodes</h2>
        {episodes.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}
      </section>
      <CommentSection />
    </div>
  );
}
