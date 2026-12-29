import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-linear-to-r from-brand-500 via-accent to-aqua text-white shadow-lg shadow-brand-500/25 hover:-translate-y-0.5 hover:shadow-brand-500/40',
  ghost: 'glass text-slate-200 hover:bg-white/10',
  danger: 'bg-red-500/90 text-white hover:bg-red-500',
};
const SIZES = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3.5 text-base' };

// `as` lets one component render a <button>, a <Link>, or an <a>: <Button as={Link} to="/x">.
// Full class names are written out so Tailwind can detect them when scanning the source.
export default function Button({
  as: Tag = 'button', variant = 'primary', size = 'md', loading = false, className = '', children, ...props
}) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={Tag === 'button' ? props.disabled || loading : undefined}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Tag>
  );
}
