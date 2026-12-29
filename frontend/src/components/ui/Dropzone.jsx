import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

// Presentational: it only reports the chosen file via onFile. The parent does the upload.
export default function Dropzone({
  onFile, accept = 'video/*', progress = null,
  title = 'Drop your video here', hint = 'MP4, MOV or WebM',
}) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const uploading = progress !== null;

  const pick = (file) => file && onFile(file);
  const open = () => !uploading && input.current.click();

  return (
    <div
      role="button" tabIndex={0} aria-label={title}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
      className={`glass cursor-pointer rounded-3xl border-2 border-dashed p-8 text-center transition focus-visible:outline-2 focus-visible:outline-brand-400 ${drag ? 'scale-[1.02] border-brand-400 bg-brand-500/10' : 'border-white/15 hover:border-brand-500/60'}`}
    >
      <input ref={input} type="file" accept={accept} hidden onChange={(e) => pick(e.target.files[0])} />
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-accent shadow-lg shadow-brand-500/30">
        <UploadCloud className="h-7 w-7 text-white" />
      </div>
      <p className="font-display text-lg font-bold">{title}</p>
      <p className="mt-1 text-sm text-slate-400">{uploading ? 'Uploading...' : `or click to browse · ${hint}`}</p>
      {uploading && <div className="mx-auto mt-5 max-w-xs"><ProgressBar label="Uploading" value={progress} /></div>}
    </div>
  );
}
