// options: ['Arial', ...] or [{ value, label }, ...]
export default function Select({ label, value, onChange, options }) {
  return (
    <label className="block text-sm text-slate-400">
      {label}
      <select
        value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-white/10 bg-ink-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-brand-500"
      >
        {options.map((o) => {
          const { value: v, label: l } = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </label>
  );
}
