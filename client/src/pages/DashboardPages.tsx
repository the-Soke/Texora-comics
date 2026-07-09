import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ComicCard } from '../components/comics/ComicCard';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../contexts/AuthContext';
import { useComics } from '../hooks/useComics';
import { api } from '../services/client';
import type { Genre } from '../types';

const genres: Genre[] = ['Action', 'Afrofuturism', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Slice of Life'];

export function Profile() {
  const { user } = useAuth();
  return <Panel title="Profile"><p>{user?.name}</p><p className="text-neutral-500">{user?.email}</p></Panel>;
}

export function Library() {
  const { data = [] } = useComics();
  return <Panel title="Library"><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{data.slice(0, 4).map((comic) => <ComicCard key={comic.id} comic={comic} />)}</div></Panel>;
}

export function Notifications() {
  return <Panel title="Notifications"><EmptyState title="You're all caught up" message="New episode alerts and creator messages will appear here." /></Panel>;
}

export function Settings() {
  return <Panel title="Settings"><div className="space-y-3"><Toggle label="Email updates" /><Toggle label="Mature content filter" /><Toggle label="Autoplay reader" /></div></Panel>;
}

export function CreatorDashboard() {
  return <Panel title="Creator Dashboard"><div className="grid gap-3 sm:grid-cols-3"><Metric label="Reads" value="1.4M" /><Metric label="Subscribers" value="82K" /><Metric label="Revenue" value="$12.8K" /></div></Panel>;
}

export function MyComics() {
  const { data = [] } = useQuery({ queryKey: ['my-comics'], queryFn: api.getMyComics });
  return (
    <Panel title="My Comics">
      {data.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{data.map((comic) => <ComicCard key={comic.id} comic={comic} />)}</div>
      ) : (
        <EmptyState title="No comics yet" message="Create your first comic, then add episodes from the upload page." />
      )}
    </Panel>
  );
}

export function CreateComic() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [error, setError] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>(['Action']);
  const mutation = useMutation({
    mutationFn: api.createComic,
    onSuccess: (comic) => {
      queryClient.invalidateQueries({ queryKey: ['comics'] });
      queryClient.invalidateQueries({ queryKey: ['my-comics'] });
      navigate(`/comics/${comic.slug}`);
    }
  });

  function toggleGenre(genre: Genre) {
    setSelectedGenres((current) => current.includes(genre) ? current.filter((item) => item !== genre) : [...current, genre]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const form = new FormData(event.currentTarget);
    form.set('genres', selectedGenres.join(','));

    try {
      await mutation.mutateAsync(form);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create comic');
    }
  }

  if (!user) return <Panel title="Create Comic"><EmptyState title="Log in required" message="Creators need to log in before publishing comics." /></Panel>;
  if (user.role !== 'creator') return <Panel title="Create Comic"><EmptyState title="Creator account required" message="Register as a creator to publish comics on Texora." /></Panel>;

  return (
    <Panel title="Create Comic">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <input name="title" required placeholder="Title" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
          <input name="slug" required placeholder="URL slug" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
        </div>
        <textarea name="description" required placeholder="Description" rows={5} className="w-full resize-y rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
        <div className="grid gap-2 sm:grid-cols-3">
          {genres.map((genre) => (
            <label key={genre} className="flex items-center gap-2 rounded-xl bg-base-raised px-3 py-2 text-sm font-semibold">
              <input type="checkbox" checked={selectedGenres.includes(genre)} onChange={() => toggleGenre(genre)} className="h-4 w-4 accent-brand" />
              {genre}
            </label>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <select name="status" defaultValue="Ongoing" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand">
            <option>Ongoing</option>
            <option>Completed</option>
            <option>Hiatus</option>
          </select>
          <input name="cover" type="file" accept="image/jpeg,image/png,image/webp" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-2.5 outline-none file:mr-3 file:rounded-full file:border-0 file:bg-brand file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white" />
        </div>
        {error && <p className="text-sm font-semibold text-red-500">{error}</p>}
        <button disabled={mutation.isPending || selectedGenres.length === 0} className="rounded-full bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60">{mutation.isPending ? 'Saving...' : 'Save comic'}</button>
      </form>
    </Panel>
  );
}

export function UploadEpisode() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { data: comics = [] } = useQuery({ queryKey: ['my-comics'], queryFn: api.getMyComics, enabled: user?.role === 'creator' });
  const firstComicId = useMemo(() => comics[0]?.id ?? '', [comics]);
  const mutation = useMutation({
    mutationFn: ({ comicId, formData }: { comicId: string; formData: FormData }) => api.uploadEpisode(comicId, formData),
    onSuccess: (episode) => {
      queryClient.invalidateQueries({ queryKey: ['episodes'] });
      setSuccess(`Episode ${episode.number} uploaded.`);
    }
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const comicId = String(form.get('comicId'));
    form.delete('comicId');

    try {
      await mutation.mutateAsync({ comicId, formData: form });
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not upload episode');
    }
  }

  if (!user) return <Panel title="Upload Episode"><EmptyState title="Log in required" message="Creators need to log in before uploading pages." /></Panel>;
  if (user.role !== 'creator') return <Panel title="Upload Episode"><EmptyState title="Creator account required" message="Register as a creator to upload comic episodes." /></Panel>;

  return (
    <Panel title="Upload Episode">
      {comics.length > 0 ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <select name="comicId" defaultValue={firstComicId} className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand">
            {comics.map((comic) => <option key={comic.id} value={comic.id}>{comic.title}</option>)}
          </select>
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="title" required placeholder="Episode title" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
            <input name="number" required min="1" type="number" placeholder="Episode number" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
          </div>
          <textarea name="summary" placeholder="Summary" rows={4} className="w-full resize-y rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />
          <input name="pages" required multiple type="file" accept="image/jpeg,image/png,image/webp" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-2.5 outline-none file:mr-3 file:rounded-full file:border-0 file:bg-brand file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white" />
          {error && <p className="text-sm font-semibold text-red-500">{error}</p>}
          {success && <p className="text-sm font-semibold text-emerald-500">{success}</p>}
          <button disabled={mutation.isPending} className="rounded-full bg-brand px-5 py-3 font-semibold text-white disabled:opacity-60">{mutation.isPending ? 'Uploading...' : 'Upload pages'}</button>
        </form>
      ) : (
        <EmptyState title="Create a comic first" message="Episodes need a comic to belong to before pages can be uploaded." />
      )}
    </Panel>
  );
}

export function Analytics() {
  return <Panel title="Analytics"><div className="h-64 rounded-2xl border border-base-border bg-base-raised p-5"><div className="h-full rounded-xl" style={{ background: 'linear-gradient(180deg, rgba(224,86,38,.45), transparent)' }} /></div></Panel>;
}

export function AdminDashboard() {
  return <Panel title="Admin Dashboard"><div className="grid gap-3 sm:grid-cols-3"><Metric label="Reports" value="12" /><Metric label="Pending comics" value="37" /><Metric label="Users" value="204K" /></div></Panel>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">{title}</h1>
        <div className="flex gap-2">
          <Link to="/my-comics" className="rounded-full bg-base-raised px-4 py-2 text-sm font-semibold">My Comics</Link>
          <Link to="/create-comic" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">Create</Link>
        </div>
      </div>
      <div className="rounded-3xl border border-base-border bg-base-panel p-5">{children}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl bg-base-raised p-5"><p className="text-sm text-neutral-500">{label}</p><p className="mt-2 font-display text-3xl font-bold">{value}</p></div>;
}

function Toggle({ label }: { label: string }) {
  return <label className="flex items-center justify-between rounded-xl bg-base-raised p-4"><span>{label}</span><input type="checkbox" className="h-5 w-5 accent-brand" /></label>;
}
