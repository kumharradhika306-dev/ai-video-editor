import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// This file lives at ai-video-editor/server/src/config/
// so the repo root is three levels up.
export const ROOT_DIR = path.resolve(__dirname, '../../..');
export const STORAGE_DIR = path.join(ROOT_DIR, 'storage');

// Node and Python both read/write these same folders.
export const paths = {
  root: ROOT_DIR,
  storage: STORAGE_DIR,
  uploads: path.join(STORAGE_DIR, 'uploads'),
  audio: path.join(STORAGE_DIR, 'audio'),
  outputs: path.join(STORAGE_DIR, 'outputs'),
  temp: path.join(STORAGE_DIR, 'temp'),
};