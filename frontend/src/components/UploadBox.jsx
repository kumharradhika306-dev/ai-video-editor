import { useRef, useState } from 'react';
import { uploadVideo, errMsg } from '../api/client.js';
import ProgressBar from './ProgressBar.jsx';

export default function UploadBox({ onUploaded }) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');

  const handle = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) return setError('Please choose a video file.');
    setError('');
    setProgress(0);
    try {
      onUploaded(await uploadVideo(file, setProgress));
    } catch (e) {
      setError(errMsg(e));
      setProgress(null);
    }
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]); }}
      className={`card border-2 border-dashed text-center transition ${drag ? 'border-brand-500 bg-brand-500/10' : 'border-slate-700'}`}
    >
      <p className="text-lg font-semibold">Drop your video here</p>
      <p className="mt-1 text-sm text-slate-400">MP4, MOV, WebM</p>
      <input ref={input} type="file" accept="video/*" hidden onChange={(e) => handle(e.target.files[0])} />
      <button className="btn-primary mt-4" disabled={progress !== null} onClick={() => input.current.click()}>
        Choose video
      </button>
      {progress !== null && <div className="mx-auto mt-5 max-w-sm"><ProgressBar label="Uploading" value={progress} /></div>}
      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
    </div>
  );
}