import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import {
  API_BASE_URL, fileUrl, errMsg,
  generateSubtitles, removeBackground, exportVideo,
} from '../api/client.js';
import { useJob } from '../hooks/useJob.js';
import { useSubtitles } from '../hooks/useSubtitles.js';
import VideoPlayer from '../components/VideoPlayer.jsx';
import SubtitleEditor from '../components/SubtitleEditor.jsx';
import StylePanel, { DEFAULT_STYLE } from '../components/StylePanel.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

export default function Editor() {
  const { id } = useParams();
  const { state } = useLocation();
  const subs = useSubtitles(id);

  const [style, setStyle] = useState(DEFAULT_STYLE);
  const [time, setTime] = useState(0);
  const [jobId, setJobId] = useState(null);
  const [task, setTask] = useState('');
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');

  const job = useJob(jobId);
  const busy = jobId && (!job || !['completed', 'failed'].includes(job.status));
  const source = fileUrl(state?.url ?? `/api/videos/${id}`);

  // Start a background job and remember what it was.
  const run = async (name, fn) => {
    setError(''); setOutput(null);
    try {
      const { jobId } = await fn();
      setTask(name); setJobId(jobId);
    } catch (e) { setError(errMsg(e)); }
  };

  // React when a job finishes.
  useEffect(() => {
    if (job?.status === 'completed') {
      if (task === 'Generating subtitles') subs.load();
      else setOutput(job.outputUrl);
    }
    if (job?.status === 'failed') setError(job.error ?? 'Job failed');
  }, [job?.status]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <VideoPlayer src={output ? fileUrl(output) : source} subtitles={subs.subtitles} style={style} onTime={setTime} />

        <div className="card flex flex-wrap items-center gap-3">
          <button className="btn-primary" disabled={busy} onClick={() => run('Generating subtitles', () => generateSubtitles(id))}>
            Generate subtitles
          </button>
          <button className="btn-ghost" disabled={busy} onClick={() => run('Removing background', () => removeBackground(id))}>
            Remove background
          </button>
          <button className="btn-ghost ml-auto" disabled={busy} onClick={() => run('Exporting video', () => exportVideo(id, subs.subtitles, style))}>
            Export MP4
          </button>
        </div>

        {jobId && job && <div className="card"><ProgressBar label={task} value={job.progress ?? 0} status={job.status} /></div>}
        {error && <p className="rounded-lg border border-red-900 bg-red-950/50 p-3 text-sm text-red-300">{error}</p>}
        {output && (
          <a className="btn-primary" href={fileUrl(output)} download>Download result</a>
        )}
      </div>

      <aside className="space-y-4">
        <StylePanel style={style} onChange={setStyle} />
        <SubtitleEditor {...subs} time={time} />
      </aside>
    </div>
  );
}