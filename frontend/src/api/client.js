import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';
const client = axios.create({ baseURL: API_BASE_URL, timeout: 15000 });

const get = (url) => client.get(url).then((r) => r.data);
const post = (url, body, cfg) => client.post(url, body, cfg).then((r) => r.data);

// Turns "/api/files/x.mp4" into a full URL the <video> tag can load.
export const fileUrl = (p) => (!p ? '' : p.startsWith('http') ? p : `${API_BASE_URL}${p}`);

export const checkBackendHealth = () => get('/api/health');

export const uploadVideo = (file, onProgress) => {
  const fd = new FormData();
  fd.append('video', file);
  return post('/api/upload', fd, {
    timeout: 0, // big files: no timeout
    onUploadProgress: (e) => onProgress?.(Math.round((e.loaded * 100) / (e.total || file.size))),
  });
};

export const getJob = (id) => get(`/api/jobs/${id}`);
export const generateSubtitles = (videoId) => post('/api/subtitles/generate', { videoId });
export const getSubtitles = (videoId) => get(`/api/subtitles/${videoId}`);
export const saveSubtitles = (videoId, subtitles) =>
  client.put(`/api/subtitles/${videoId}`, { subtitles }).then((r) => r.data);
export const removeBackground = (videoId) => post('/api/background/remove', { videoId });
export const exportVideo = (videoId, subtitles, style) =>
  post('/api/export', { videoId, subtitles, style });
export const createScriptVideo = (script, voice) => post('/api/script-video', { script, voice });

export const errMsg = (e) => e.response?.data?.error?.message ?? e.message;

export default client;