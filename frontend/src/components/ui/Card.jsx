// glow=true wraps the card in a gradient border (padding trick: 1px gradient shell, solid inner).
export default function Card({ glow = false, hover = false, className = '', children }) {
  const lift = hover ? 'transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07]' : '';
  const inner = `glass rounded-3xl p-6 ${lift} ${glow ? 'h-full bg-ink-900' : className}`;
  if (!glow) return <div className={inner}>{children}</div>;
  return (
    <div className={`rounded-3xl bg-linear-to-br from-brand-500/60 via-accent/30 to-aqua/50 p-px ${className}`}>
      <div className={inner}>{children}</div>
    </div>
  );
}
