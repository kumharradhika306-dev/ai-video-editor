import { ArrowRight } from 'lucide-react';
import { Button, Reveal } from '../ui';

export default function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-brand-600/40 via-ink-900 to-accent/30 px-8 py-16 text-center">
          <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 animate-spin-slow rounded-full bg-accent/30 blur-3xl" />
          <h2 className="font-display-tight relative text-4xl font-extrabold sm:text-5xl">Ready to make your first video?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-slate-300">Upload a clip and get subtitles in minutes.</p>
          <Button as="a" href="#upload" size="lg" className="relative mt-8">
            Start editing <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
