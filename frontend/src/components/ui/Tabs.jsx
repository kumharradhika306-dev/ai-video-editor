import { motion } from 'framer-motion';
import { useId } from 'react';

// Controlled component: the parent owns `value` and passes `onChange`.
// layoutId makes the highlight pill slide between tabs.
export default function Tabs({ tabs, value, onChange }) {
  const uid = useId();
  return (
    <div role="tablist" className="glass inline-flex gap-1 rounded-xl p-1">
      {tabs.map((t) => (
        <button
          key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={`relative rounded-lg px-4 py-1.5 text-sm font-medium transition ${value === t.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}
        >
          {value === t.id && (
            <motion.span layoutId={`tab-${uid}`} className="absolute inset-0 rounded-lg bg-brand-500/30" transition={{ type: 'spring', duration: 0.4 }} />
          )}
          <span className="relative">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
