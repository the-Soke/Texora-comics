import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form onSubmit={onSubmit} className="flex h-11 min-w-0 flex-1 items-center gap-1 rounded-full border border-base-border bg-base-raised pl-1.5 pr-2 transition focus-within:border-brand/60">
      {!compact && (
        <span className="hidden rounded-full px-3 py-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 sm:inline">All</span>
      )}
      {!compact && <span className="hidden h-5 w-px bg-base-border sm:inline" />}
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Explore over 100,000 comics"
        className="min-w-0 flex-1 bg-transparent px-3 text-sm text-neutral-950 outline-none placeholder:text-neutral-500 dark:text-white"
      />
      <button aria-label="Search" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-base-panel">
        <span className="text-xs font-black">GO</span>
      </button>
    </form>
  );
}
