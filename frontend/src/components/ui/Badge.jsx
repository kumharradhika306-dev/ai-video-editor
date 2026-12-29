const TONES = {
  brand: 'border-brand-500/30 bg-brand-500/10 text-brand-400',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  danger: 'border-red-500/30 bg-red-500/10 text-red-400',
  neutral: 'border-white/10 bg-white/5 text-slate-300',
};

export default function Badge({ tone = 'brand', children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}
