export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 font-bold">
            AV
          </span>
          <span className="text-lg font-semibold">AI Video Editor</span>
        </div>
        <nav className="text-sm text-slate-400">Home</nav>
      </div>
    </header>
  );
}