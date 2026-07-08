import { Link } from 'react-router-dom';

export function ReaderControls({ title }: { title: string }) {
  return (
    <div className="sticky top-16 z-20 flex items-center justify-between gap-3 border-b border-base-border bg-base-bg/95 px-4 py-3 backdrop-blur sm:px-6">
      <Link to="/" className="rounded-full bg-base-raised px-4 py-2 text-sm font-semibold">Back</Link>
      <p className="truncate font-display font-bold">{title}</p>
      <div className="flex gap-2">
        <button className="rounded-full bg-base-raised px-3 py-2 text-sm">A-</button>
        <button className="rounded-full bg-base-raised px-3 py-2 text-sm">A+</button>
      </div>
    </div>
  );
}
