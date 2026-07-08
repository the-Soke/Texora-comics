export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-base-border bg-base-panel p-10 text-center">
      <p className="font-display text-xl font-bold text-neutral-950 dark:text-white">{title}</p>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{message}</p>
    </div>
  );
}
