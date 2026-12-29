import { useState } from 'react';
import { Reveal } from '../ui';

const checker = {
  backgroundImage: 'conic-gradient(#1b1b27 25%, #2a2a3d 0 50%, #1b1b27 0 75%, #2a2a3d 0)',
  backgroundSize: '24px 24px',
};

function Subject() {
  return (
    <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center">
      <div className="h-20 w-20 rounded-full bg-linear-to-br from-amber-200 to-orange-400" />
      <div className="-mt-2 h-40 w-56 rounded-t-[5rem] bg-linear-to-b from-brand-500 to-brand-600" />
    </div>
  );
}

// Two layers stacked; the "after" layer is clipped with clip-path so only the part
// right of the slider shows. The invisible <input type=range> on top does the dragging.
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="showcase" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <Reveal className="text-center">
        <h2 className="font-display-tight text-4xl font-extrabold sm:text-5xl">Background gone. <span className="gradient-text">No green screen.</span></h2>
        <p className="mt-4 text-slate-400">Drag the slider to compare.</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="relative aspect-video select-none overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-brand-500/10">
          <div className="absolute inset-0 bg-linear-to-br from-orange-500 via-pink-500 to-cyan-400">
            <div className="absolute left-[8%] top-[12%] h-24 w-24 rounded-full bg-yellow-300/80" />
            <div className="absolute bottom-0 right-[6%] h-40 w-24 rounded-t-full bg-emerald-400/70" />
            <Subject />
          </div>
          <div className="absolute inset-0" style={{ ...checker, clipPath: `inset(0 0 0 ${pos}%)` }}>
            <Subject />
          </div>

          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium">Before</span>
          <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium">After</span>

          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-950 shadow-lg">↔</span>
          </div>

          <input
            type="range" min="0" max="100" value={pos} aria-label="Before and after slider"
            onChange={(e) => setPos(Number(e.target.value))}
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </Reveal>
    </section>
  );
}
