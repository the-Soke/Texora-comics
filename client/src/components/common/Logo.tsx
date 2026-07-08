import { Link } from 'react-router-dom';

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-brand" />
      <span className="font-display text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
        Tex<span className="text-brand">ora</span>
      </span>
    </Link>
  );
}
