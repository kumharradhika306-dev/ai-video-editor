export default function SubtitleEditor({ subtitles, time, update, remove, add, save, dirty }) {
  return (
    <div className="card flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Subtitles <span className="text-slate-500">({subtitles.length})</span></h3>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={add}>+ Add</button>
          <button className="btn-primary" disabled={!dirty} onClick={save}>Save</button>
        </div>
      </div>

      <div className="max-h-[26rem] space-y-2 overflow-y-auto pr-1">
        {subtitles.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">No subtitles yet. Click "Generate subtitles".</p>
        )}
        {subtitles.map((s, i) => {
          const on = time >= s.start && time <= s.end;
          return (
            <div key={i} className={`rounded-lg border p-2 ${on ? 'border-brand-500 bg-brand-500/10' : 'border-slate-800'}`}>
              <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                <input type="number" step="0.1" min="0" className="input w-20 py-1" value={s.start}
                  onChange={(e) => update(i, { start: Number(e.target.value) })} />
                <span>to</span>
                <input type="number" step="0.1" min="0" className="input w-20 py-1" value={s.end}
                  onChange={(e) => update(i, { end: Number(e.target.value) })} />
                <button className="ml-auto text-red-400 hover:text-red-300" onClick={() => remove(i)}>Delete</button>
              </div>
              <input className="input" value={s.text} onChange={(e) => update(i, { text: e.target.value })} />
            </div>
          );
        })}
      </div>
    </div>
  );
}