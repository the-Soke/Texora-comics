import { EpisodeCard } from '../components/comics/EpisodeCard';
import { useComics, useEpisodes } from '../hooks/useComics';

export default function LatestUpdates() {
  const { data: comics = [] } = useComics({ sort: 'latest' });
  const firstComic = comics[0];
  const { data: episodes = [] } = useEpisodes(firstComic?.id);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Latest Updates</h1>
      {episodes.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}
    </div>
  );
}
