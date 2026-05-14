export function BlogCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="h-48 animate-pulse bg-zinc-200 dark:bg-zinc-800" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-6 w-4/5 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
