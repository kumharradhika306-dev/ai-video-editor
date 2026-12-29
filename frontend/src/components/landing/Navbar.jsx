import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useBackendStatus } from '../../hooks/useBackendStatus.js';
import { Button } from '../ui';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#showcase', label: 'Showcase' },
  { href: '#faq', label: 'FAQ' },
];
const DOT = { checking: 'bg-yellow-400 animate-pulse', connected: 'bg-emerald-400', error: 'bg-red-500' };
const LABEL = { checking: 'Checking', connected: 'Online', error: 'Offline' };

export default function Navbar() {
  const { status } = useBackendStatus();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition ${scrolled || open ? 'glass bg-ink-950/70' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-accent font-display text-lg font-extrabold text-white shadow-lg shadow-brand-500/30">V</span>
          <span className="font-display text-xl font-extrabold tracking-tight">Vevo</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-400 transition hover:text-white">{l.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 text-xs text-slate-400 sm:flex" title="Node backend status">
            <span className={`h-2 w-2 rounded-full ${DOT[status]}`} />
            {LABEL[status]}
          </span>
          <Button as="a" href="#upload" size="sm" className="hidden sm:inline-flex">Open editor</Button>
          <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
            <div className="flex flex-col gap-1 px-6 pb-4">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/10">{l.label}</a>
              ))}
              <Button as="a" href="#upload" onClick={() => setOpen(false)} className="mt-2">Open editor</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
