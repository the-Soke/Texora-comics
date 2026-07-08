export function LoadingSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[2/3] rounded-xl bg-base-raised" />
          <div className="mt-3 h-4 rounded bg-base-raised" />
          <div className="mt-2 h-3 w-2/3 rounded bg-base-raised" />
        </div>
      ))}
    </div>
  );
}
