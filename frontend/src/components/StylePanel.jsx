export const DEFAULT_STYLE = { font: 'Arial', fontSize: 28, color: '#ffffff', position: 'bottom', box: true };

export default function StylePanel({ style, onChange }) {
  const set = (patch) => onChange({ ...style, ...patch });
  return (
    <div className="card space-y-4">
      <h3 className="font-semibold">Subtitle style</h3>

      <label className="block text-sm text-slate-400">Font
        <select className="input mt-1" value={style.font} onChange={(e) => set({ font: e.target.value })}>
          {['Arial', 'Verdana', 'Georgia', 'Impact', 'Courier New'].map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>

      <label className="block text-sm text-slate-400">Size: {style.fontSize}px
        <input type="range" min="16" max="64" className="mt-1 w-full accent-brand-500"
          value={style.fontSize} onChange={(e) => set({ fontSize: Number(e.target.value) })} />
      </label>

      <div className="flex items-center justify-between text-sm text-slate-400">
        Color
        <input type="color" value={style.color} onChange={(e) => set({ color: e.target.value })}
          className="h-8 w-12 cursor-pointer rounded bg-transparent" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['top', 'middle', 'bottom'].map((p) => (
          <button key={p} onClick={() => set({ position: p })}
            className={`rounded-lg border py-1.5 text-sm capitalize ${style.position === p ? 'border-brand-500 bg-brand-500/20' : 'border-slate-700'}`}>
            {p}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-400">
        <input type="checkbox" className="accent-brand-500" checked={style.box} onChange={(e) => set({ box: e.target.checked })} />
        Dark box behind text
      </label>
    </div>
  );
}