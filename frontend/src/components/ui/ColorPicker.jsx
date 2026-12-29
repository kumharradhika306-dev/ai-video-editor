const DEFAULTS = ['#ffffff', '#facc15', '#22d3ee', '#e879f9', '#4ade80', '#fb7185'];

export default function ColorPicker({ label, value, onChange, swatches = DEFAULTS }) {
  return (
    <div className="text-sm text-slate-400">
      <div className="mb-2 flex items-center justify-between">
        {label}
        <input
          type="color" value={value} onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} custom color`}
          className="h-7 w-10 cursor-pointer rounded border border-white/10 bg-transparent"
        />
      </div>
      <div className="flex gap-2">
        {swatches.map((c) => (
          <button
            key={c} type="button" aria-label={c} onClick={() => onChange(c)} style={{ background: c }}
            className={`h-7 w-7 rounded-full border-2 transition hover:scale-110 ${value === c ? 'border-white' : 'border-transparent'}`}
          />
        ))}
      </div>
    </div>
  );
}
