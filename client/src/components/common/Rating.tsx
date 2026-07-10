export function Rating({ value }: { value: number }) {
  return (
    <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-500">
      <span aria-hidden>*</span>
      <span>{value.toFixed(1)}</span>
    </div>
  );
}
