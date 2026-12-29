export default function ProgressBar({ label, value = 0, status = 'processing' }) {
  const failed = status === 'failed';
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-400">
        <span>{label}</span>
        <span>{failed ? 'Failed' : `${Math.round(value)}%`}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${failed ? 'bg-red-500' : 'bg-linear-to-r from-brand-500 to-accent'}`}
          style={{ width: `${failed ? 100 : value}%` }}
        />
      </div>
    </div>
  );
}