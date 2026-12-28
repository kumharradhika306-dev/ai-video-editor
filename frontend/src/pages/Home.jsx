import { useBackendStatus } from '../hooks/useBackendStatus.js';

// Full class names are written out so Tailwind can find them when it scans the source.
// Building names like `bg-${color}-400` would NOT work.
const STATUS_UI = {
  checking: { dot: 'bg-yellow-400 animate-pulse', label: 'Checking backend...' },
  connected: { dot: 'bg-green-400', label: 'Backend connected' },
  error: { dot: 'bg-red-500', label: 'Backend unreachable' },
};

export default function Home() {
  const { status, data, recheck } = useBackendStatus();
  const ui = STATUS_UI[status];

  return (
    <section>
      <h1 className="text-3xl font-bold">Edit videos with AI</h1>
      <p className="mt-2 max-w-xl text-slate-400">
        Auto-subtitles, background removal and text-to-speech. Upload features come next.
      </p>

      <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3">
        <span className={`h-3 w-3 rounded-full ${ui.dot}`} />
        <span className="font-medium">{ui.label}</span>

        {status === 'connected' && (
          <span className="text-sm text-slate-500">uptime {data.uptimeSeconds}s</span>
        )}
        {status === 'error' && (
          <button
            onClick={recheck}
            className="rounded-md bg-brand-500 px-3 py-1 text-sm font-medium hover:bg-brand-600"
          >
            Retry
          </button>
        )}
      </div>
    </section>
  );
}