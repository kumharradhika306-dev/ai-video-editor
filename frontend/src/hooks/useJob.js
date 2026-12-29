import { useEffect, useState } from 'react';
import { getJob } from '../api/client.js';
import { useSocket } from './useSocket.js';

// Tracks one job: instant updates via Socket.IO ('job:progress'),
// plus polling every 2s as a fallback if the socket drops.
export function useJob(jobId) {
  const socket = useSocket();
  const [job, setJob] = useState(null);

  useEffect(() => {
    setJob(null);
    if (!jobId) return;
    let stop = false;

    const onProgress = (p) => p.jobId === jobId && setJob((j) => ({ ...j, ...p }));
    socket.on('job:progress', onProgress);

    const poll = async () => {
      try {
        const j = await getJob(jobId);
        if (!stop) setJob(j);
        if (['completed', 'failed'].includes(j.status)) clearInterval(timer);
      } catch { /* retry next tick */ }
    };
    const timer = setInterval(poll, 2000);
    poll();

    return () => {
      stop = true;
      clearInterval(timer);
      socket.off('job:progress', onProgress);
    };
  }, [jobId, socket]);

  return job;
}