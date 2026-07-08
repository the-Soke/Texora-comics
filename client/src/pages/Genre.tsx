import { useParams } from 'react-router-dom';
import { ComicCard } from '../components/comics/ComicCard';
import { useComics } from '../hooks/useComics';

export default function Genre() {
  const { genre = '' } = useParams();
  const decoded = decodeURIComponent(genre);
  const { data = [] } = useComics({ genre: decoded });
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">{decoded}</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">{data.map((comic) => <ComicCard key={comic.id} comic={comic} />)}</div>
    </div>
  );
}
