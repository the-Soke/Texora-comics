import { useParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ReaderControls } from '../components/reader/ReaderControls';
import { useEpisode } from '../hooks/useComics';

export default function EpisodeReader() {
  const { episodeId } = useParams();
  const { data: episode } = useEpisode(episodeId);

  if (!episode) return <EmptyState title="Episode not found" message="The selected episode could not be loaded." />;

  return (
    <div className="-mx-4 -my-6 sm:-mx-6">
      <ReaderControls title={`Episode ${episode.number}: ${episode.title}`} />
      <div className="mx-auto max-w-3xl bg-black">
        {episode.pages.map((page, index) => (
          page.startsWith('http') ? (
            <img key={index} src={page} alt={`Page ${index + 1}`} className="block w-full" />
          ) : (
            <div key={index} className="flex aspect-[9/14] items-end justify-center p-8" style={{ background: page }}>
              <p className="font-display text-4xl font-black text-white drop-shadow">Page {index + 1}</p>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
