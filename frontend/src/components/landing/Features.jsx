import { Captions, Eraser, Mic, Palette } from 'lucide-react';
import { Card, Reveal } from '../ui';

const checker = {
  backgroundImage: 'conic-gradient(#1b1b27 25%, #2a2a3d 0 50%, #1b1b27 0 75%, #2a2a3d 0)',
  backgroundSize: '14px 14px',
};

// Tiny animated demos, one per feature.
const SubtitleDemo = () => (
  <div className="space-y-1.5 text-xs">
    {['So today we are', 'talking about AI', 'video editing'].map((t, i) => (
      <div key={t} className={`rounded-md px-2 py-1 ${i === 1 ? 'animate-pulse bg-brand-500/25 text-white' : 'bg-white/5 text-slate-400'}`}>{t}</div>
    ))}
  </div>
);
const BgDemo = () => (
  <div className="relative h-16 overflow-hidden rounded-lg" style={checker}>
    <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center">
      <div className="h-6 w-6 rounded-full bg-amber-300" />
      <div className="h-8 w-14 rounded-t-3xl bg-brand-500" />
    </div>
  </div>
);
const VoiceDemo = () => (
  <div className="flex h-16 items-center gap-1">
    {Array.from({ length: 22 }, (_, i) => (
      <span key={i} className="w-1 animate-pulse rounded-full bg-aqua/70" style={{ height: `${25 + Math.abs(Math.sin(i * 1.3)) * 70}%`, animationDelay: `${i * 70}ms` }} />
    ))}
  </div>
);
const StyleDemo = () => (
  <div className="flex h-16 items-center gap-2">
    {['#fff', '#facc15', '#22d3ee', '#e879f9', '#4ade80'].map((c) => (
      <span key={c} className="h-8 w-8 rounded-full transition hover:scale-125" style={{ background: c }} />
    ))}
  </div>
);

const FEATURES = [
  { icon: Captions, title: 'AI subtitles', text: 'Whisper transcribes with word-level timestamps. Fix any line in the editor.', Demo: SubtitleDemo },
  { icon: Eraser, title: 'Background removal', text: 'Cut out the subject, then go transparent, solid color, blur or a new image.', Demo: BgDemo },
  { icon: Mic, title: 'Script to video', text: 'Paste text, pick a natural voice and get a narrated video in minutes.', Demo: VoiceDemo },
  { icon: Palette, title: 'Style and export', text: 'Fonts, colors, positions and presets. Burn into MP4 or export .srt/.ass.', Demo: StyleDemo },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display-tight text-4xl font-extrabold sm:text-5xl">Everything you need to <span className="gradient-text">finish faster</span></h2>
        <p className="mt-4 text-slate-400">Four AI-powered tools in one editor. No credits, no subscriptions.</p>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text, Demo }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <Card hover className="h-full">
              <Icon className="h-7 w-7 text-brand-400" />
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 min-h-16 text-sm text-slate-400">{text}</p>
              <div className="mt-4 rounded-xl bg-black/30 p-3"><Demo /></div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
