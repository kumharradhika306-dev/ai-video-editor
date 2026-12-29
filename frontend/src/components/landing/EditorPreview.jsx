import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Captions, Eraser, Mic, Palette } from 'lucide-react';

const LINES = ['Welcome to Vevo', 'Subtitles in seconds', 'Powered by Whisper'];
// Deterministic "waveform": same heights on every render, no randomness.
const BARS = Array.from({ length: 56 }, (_, i) => 18 + Math.abs(Math.sin(i * 1.7)) * 70);
const CLIPS = [
  { left: '2%', width: '24%', tone: 'from-brand-500 to-brand-600' },
  { left: '30%', width: '30%', tone: 'from-accent to-brand-500' },
  { left: '64%', width: '32%', tone: 'from-aqua to-brand-500' },
];

// A pure-CSS mock of the real editor, used as the hero visual.
export default function EditorPreview() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % LINES.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="rounded-3xl bg-linear-to-br from-brand-500/50 via-accent/20 to-aqua/40 p-px shadow-2xl shadow-brand-500/20">
      <div className="overflow-hidden rounded-3xl bg-ink-900">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-xs text-slate-500">interview-final.mp4 · Vevo Editor</span>
        </div>

        <div className="grid grid-cols-[2.5rem_1fr_7rem] gap-3 p-3">
          <div className="flex flex-col items-center gap-3 py-2 text-slate-500">
            <Captions className="h-5 w-5 text-brand-400" /><Eraser className="h-5 w-5" /><Mic className="h-5 w-5" /><Palette className="h-5 w-5" />
          </div>

          <div className="relative aspect-video overflow-hidden rounded-xl bg-linear-to-br from-indigo-900 via-fuchsia-900 to-cyan-900">
            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center opacity-70">
              <div className="h-12 w-12 rounded-full bg-amber-200/80" />
              <div className="-mt-1 h-20 w-28 rounded-t-[2.5rem] bg-white/20" />
            </div>
            <div className="absolute inset-x-0 bottom-4 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i} initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}
                  className="rounded-md bg-black/60 px-3 py-1 text-sm font-bold text-white"
                >
                  {LINES[i]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-2 text-[10px] text-slate-400">
            <p className="font-semibold text-slate-300">Style</p>
            {['Classic', 'Bold Yellow', 'Neon'].map((s, n) => (
              <div key={s} className={`rounded-md border px-2 py-1.5 ${n === i % 3 ? 'border-brand-500 bg-brand-500/15 text-white' : 'border-white/10'}`}>{s}</div>
            ))}
            <div className="flex gap-1 pt-1">
              {['#fff', '#facc15', '#22d3ee'].map((c) => <span key={c} className="h-4 w-4 rounded-full" style={{ background: c }} />)}
            </div>
          </div>
        </div>

        <div className="space-y-2 border-t border-white/5 p-3">
          <div className="relative h-8 rounded-lg bg-white/5">
            {CLIPS.map((c) => (
              <div key={c.left} className={`absolute top-1 h-6 rounded-md bg-linear-to-r ${c.tone} opacity-90`} style={{ left: c.left, width: c.width }} />
            ))}
            <motion.div className="absolute top-0 h-full w-0.5 bg-white" animate={{ left: ['2%', '96%'] }} transition={{ duration: 6.6, repeat: Infinity, ease: 'linear' }} />
          </div>
          <div className="flex h-10 items-center gap-[3px]">
            {BARS.map((h, n) => (
              <motion.span
                key={n} className="flex-1 rounded-full bg-brand-400/60" style={{ height: `${h}%` }}
                animate={{ scaleY: [1, 0.45, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: n * 0.04 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
