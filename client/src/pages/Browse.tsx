import { ComicCard } from '../components/comics/ComicCard';
import { Pagination } from '../components/common/Pagination';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { useComics } from '../hooks/useComics';

export default function Browse() {
  const { data = [], isLoading } = useComics();
  if (isLoading) return <LoadingSkeleton />;
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Browse Comics</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {data.map((comic) => <ComicCard key={comic.id} comic={comic} />)}
      </div>
      <Pagination />
    </div>
  );
}
