import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ES modules don't have __dirname, so we rebuild it from import.meta.url
// (the file:// URL of the current module).
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load server/.env into process.env. This must run before anything reads process.env.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Read once, validate once, export one typed object.
// The rest of the app imports `env` and never touches process.env directly.
export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
  aiServiceUrl: process.env.AI_SERVICE_URL ?? 'http://localhost:8000',
};

env.isProd = env.nodeEnv === 'production';

if (Number.isNaN(env.port)) {
  throw new Error('PORT must be a number');
}