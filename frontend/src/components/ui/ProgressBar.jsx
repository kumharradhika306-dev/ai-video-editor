export default function ProgressBar({ label, value = 0, status = 'processing' }) {
  const failed = status === 'failed';
  const pct = failed ? 100 : Math.min(100, Math.max(0, value));
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs text-slate-400">
        <span>{label}</span>
        <span>{failed ? 'Failed' : `${Math.round(value)}%`}</span>
      </div>
      <div
        role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}
        className="h-2 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${failed ? 'bg-red-500' : 'bg-linear-to-r from-brand-500 via-accent to-aqua'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
