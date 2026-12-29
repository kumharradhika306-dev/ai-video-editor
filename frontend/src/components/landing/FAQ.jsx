import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../ui';

const ITEMS = [
  { q: 'Is Vevo really free?', a: 'Yes. Everything runs on open-source tools: faster-whisper, FFmpeg, rembg and edge-tts. No paid APIs and no watermark.' },
  { q: 'Do my videos leave my computer?', a: 'Processing happens on the Vevo server you run. Nothing is sent to third-party AI services.' },
  { q: 'Which languages do subtitles support?', a: 'Whisper handles 90+ languages and can auto-detect the spoken language.' },
  { q: 'What video formats can I upload?', a: 'MP4, MOV and WebM work well. Exports are H.264 MP4 at 720p or 1080p.' },
  { q: 'Can I edit the subtitles?', a: 'Yes. Change text and timing, add, split or delete lines, and restyle them with live preview.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24">
      <Reveal className="text-center">
        <h2 className="font-display-tight text-4xl font-extrabold">Questions, answered</h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        {ITEMS.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.q} className="glass rounded-2xl">
              <button
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {it.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-slate-400">{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
