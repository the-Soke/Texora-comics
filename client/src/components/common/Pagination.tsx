export function Pagination() {
  return (
    <div className="flex items-center justify-center gap-2 pt-6">
      {[1, 2, 3, 4].map((page) => (
        <button key={page} className={`h-9 w-9 rounded-full text-sm font-semibold ${page === 1 ? 'bg-brand text-white' : 'bg-base-raised text-neutral-700 dark:text-neutral-200'}`}>
          {page}
        </button>
      ))}
    </div>
  );
}
