import { Upload, Sparkles, Download } from 'lucide-react';
import { Reveal } from '../ui';

const STEPS = [
  { icon: Upload, title: 'Upload', text: 'Drop in a video, or start from a written script.' },
  { icon: Sparkles, title: 'Let AI work', text: 'Subtitles, cutouts and voices run in the background with live progress.' },
  { icon: Download, title: 'Export', text: 'Fine-tune the style, then download your finished MP4.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <Reveal className="text-center">
        <h2 className="font-display-tight text-4xl font-extrabold sm:text-5xl">From raw clip to <span className="gradient-text">published</span> in 3 steps</h2>
      </Reveal>
      <div className="relative mt-16 grid gap-8 md:grid-cols-3">
        <div aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-linear-to-r from-transparent via-brand-500/60 to-transparent md:block" />
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.12} className="relative text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-accent shadow-lg shadow-brand-500/30">
              <Icon className="h-7 w-7 text-white" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-brand-400">Step {i + 1}</p>
            <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm text-slate-400">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
