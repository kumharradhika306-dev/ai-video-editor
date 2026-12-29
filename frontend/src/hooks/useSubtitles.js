import { useCallback, useEffect, useState } from 'react';
import { getSubtitles, saveSubtitles } from '../api/client.js';

// Subtitle shape: { start: seconds, end: seconds, text: string }
export function useSubtitles(videoId) {
  const [subtitles, setSubtitles] = useState([]);
  const [dirty, setDirty] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getSubtitles(videoId);
      setSubtitles(data.subtitles ?? []);
      setDirty(false);
    } catch { /* none yet */ }
  }, [videoId]);

  useEffect(() => { load(); }, [load]);

  const edit = (fn) => { setSubtitles(fn); setDirty(true); };
  const update = (i, patch) => edit((s) => s.map((x, n) => (n === i ? { ...x, ...patch } : x)));
  const remove = (i) => edit((s) => s.filter((_, n) => n !== i));
  const add = () => edit((s) => {
    const last = s.at(-1)?.end ?? 0;
    return [...s, { start: last, end: last + 2, text: 'New subtitle' }];
  });
  const save = async () => { await saveSubtitles(videoId, subtitles); setDirty(false); };

  return { subtitles, dirty, load, update, remove, add, save };
}