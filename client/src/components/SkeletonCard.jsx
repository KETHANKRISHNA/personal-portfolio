export default function SkeletonCard() {
  return (
    <div className="panel animate-pulse">
      <div className="mb-5 h-44 rounded-lg bg-slate-200 dark:bg-white/10" />
      <div className="mb-3 h-5 w-2/3 rounded bg-slate-200 dark:bg-white/10" />
      <div className="mb-2 h-4 rounded bg-slate-200 dark:bg-white/10" />
      <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
    </div>
  );
}
