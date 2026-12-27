import axios from 'axios';
import { env } from '../config/env.js';
import { AppError } from '../utils/errors.js';

// An axios "instance": a pre-configured client. Every request made with it
// automatically uses this baseURL, so later calls are just aiClient.post('/transcribe', ...).
// The 5s timeout suits quick calls like health checks. Long jobs (transcribe, etc.)
// will override it per request later.
export const aiClient = axios.create({
  baseURL: env.aiServiceUrl,
  timeout: 5000,
});

export async function checkAiHealth() {
  try {
    const { data } = await aiClient.get('/health');
    return data;
  } catch (err) {
    // axios puts the server's reply in err.response ONLY if Python actually answered.
    if (err.response) {
      throw new AppError(`AI service responded with ${err.response.status}`, 502); // Bad Gateway
    }
    // No response at all: Python is down, wrong port, or timed out.
    throw new AppError(`AI service unreachable at ${env.aiServiceUrl}`, 503); // Service Unavailable
  }
}