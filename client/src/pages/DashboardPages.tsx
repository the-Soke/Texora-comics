import { Link } from 'react-router-dom';
import { ComicCard } from '../components/comics/ComicCard';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../contexts/AuthContext';
import { useComics } from '../hooks/useComics';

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
  const { data = [] } = useComics();
  return <Panel title="My Comics"><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{data.slice(0, 3).map((comic) => <ComicCard key={comic.id} comic={comic} />)}</div></Panel>;
}

export function CreateComic() {
  return <Panel title="Create Comic"><EditorForm fields={['Title', 'Genre', 'Description']} action="Save comic" /></Panel>;
}

export function UploadEpisode() {
  return <Panel title="Upload Episode"><EditorForm fields={['Comic', 'Episode title', 'Release date']} action="Upload pages" /></Panel>;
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

function EditorForm({ fields, action }: { fields: string[]; action: string }) {
  return <div className="space-y-3">{fields.map((field) => <input key={field} placeholder={field} className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" />)}<button className="rounded-full bg-brand px-5 py-3 font-semibold text-white">{action}</button></div>;
}
