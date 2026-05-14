export default function Loader({ label = 'Loading' }) {
  return (
    <div className="flex min-h-64 items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-skybrand dark:border-zinc-800" />
        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
      </div>
    </div>
  );
}
