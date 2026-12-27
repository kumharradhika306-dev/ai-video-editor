import fs from 'node:fs/promises';
import { paths } from '../config/paths.js';

// async/await: `fs/promises` functions return Promises, so `await` pauses THIS function
// until the disk operation finishes, without blocking the whole server.
export async function ensureStorageDirs() {
  const dirs = [paths.uploads, paths.audio, paths.outputs, paths.temp];
  // `recursive: true` means "create parents too, and don't error if it already exists".
  // Promise.all runs the mkdirs in parallel and waits for all of them.
  await Promise.all(dirs.map((dir) => fs.mkdir(dir, { recursive: true })));
}