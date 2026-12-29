import { useEffect, useState } from 'react';
import { createScriptVideo, fileUrl, errMsg } from '../api/client.js';
import { useJob } from '../hooks/useJob.js';
import ProgressBar from '../components/ProgressBar.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';

const VOICES = [
  { id: 'en-US-AriaNeural', label: 'Aria (US, female)' },
  { id: 'en-US-GuyNeural', label: 'Guy (US, male)' },
  { id: 'en-GB-SoniaNeural', label: 'Sonia (UK, female)' },
  { id: 'en-IN-NeerjaNeural', label: 'Neerja (India, female)' },
];

export default function ScriptToVideo() {
  const [script, setScript] = useState('');
  const [voice, setVoice] = useState(VOICES[0].id);
  const [jobId, setJobId] = useState(null);
  const [error, setError] = useState('');
  const job = useJob(jobId);
  const busy = jobId && (!job || !['completed', 'failed'].includes(job.status));

  useEffect(() => { if (job?.status === 'failed') setError(job.error ?? 'Job failed'); }, [job?.status]);

  const submit = async () => {
    setError('');
    try { setJobId((await createScriptVideo(script, voice)).jobId); }
    catch (e) { setError(errMsg(e)); }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Script to Video</h1>
        <p className="mt-1 text-slate-400">Write a script, pick a voice, and Vevo creates a narrated video.</p>
      </div>

      <div className="card space-y-4">
        <textarea className="input h-48 resize-none" placeholder="Paste or write your script..."
          value={script} onChange={(e) => setScript(e.target.value)} />
        <div className="flex flex-wrap items-center gap-3">
          <select className="input w-auto" value={voice} onChange={(e) => setVoice(e.target.value)}>
            {VOICES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
          </select>
          <span className="text-xs text-slate-500">{script.length} characters</span>
          <button className="btn-primary ml-auto" disabled={busy || script.trim().length < 10} onClick={submit}>
            Generate video
          </button>
        </div>
      </div>

      {jobId && job && <div className="card"><ProgressBar label="Generating video" value={job.progress ?? 0} status={job.status} /></div>}
      {error && <p className="rounded-lg border border-red-900 bg-red-950/50 p-3 text-sm text-red-300">{error}</p>}
      {job?.status === 'completed' && <VideoPlayer src={fileUrl(job.outputUrl)} />}
    </div>
  );
}