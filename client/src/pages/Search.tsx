import { useSearchParams } from 'react-router-dom';
import { ComicCard } from '../components/comics/ComicCard';
import { EmptyState } from '../components/common/EmptyState';
import { useComics } from '../hooks/useComics';

export default function Search() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data = [] } = useComics({ query });
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Search</h1>
      <p className="mt-2 text-neutral-500">Results for "{query || 'all comics'}"</p>
      {data.length === 0 ? <EmptyState title="No comics found" message="Try another title, creator, or genre." /> : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">{data.map((comic) => <ComicCard key={comic.id} comic={comic} />)}</div>
      )}
    </div>
  );
}
