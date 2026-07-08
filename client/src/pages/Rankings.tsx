import { ComicCard } from '../components/comics/ComicCard';
import { useComics } from '../hooks/useComics';

export default function Rankings() {
  const { data = [] } = useComics({ sort: 'ranking' });
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Rankings</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">{data.map((comic, index) => <ComicCard key={comic.id} comic={comic} rank={index + 1} />)}</div>
    </div>
  );
}
