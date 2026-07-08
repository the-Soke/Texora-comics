import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/client';

export function CommentSection() {
  const { data = [] } = useQuery({ queryKey: ['comments'], queryFn: api.getComments });
  return (
    <section className="rounded-2xl border border-base-border bg-base-panel p-5">
      <h2 className="font-display text-lg font-bold">Comments</h2>
      <div className="mt-4 space-y-4">
        {data.map((comment) => (
          <article key={comment.id} className="border-b border-base-border pb-4 last:border-0 last:pb-0">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">{comment.user}</p>
              <span className="text-xs text-neutral-500">{comment.createdAt}</span>
            </div>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
