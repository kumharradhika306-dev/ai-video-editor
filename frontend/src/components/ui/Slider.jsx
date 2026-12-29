export default function Slider({ label, value, onChange, min = 0, max = 100, step = 1, unit = '' }) {
  return (
    <label className="block text-sm text-slate-400">
      <span className="flex justify-between">
        {label}
        <span className="text-slate-200">{value}{unit}</span>
      </span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full cursor-pointer accent-brand-500"
      />
    </label>
  );
}
