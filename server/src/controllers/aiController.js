import { checkAiHealth } from '../services/aiClient.js';

// Controller = the request handler. It does no heavy work itself;
// it calls a service and shapes the response.
// Express 5 forwards errors from async handlers to errorHandler automatically,
// so no try/catch is needed here.
export async function aiHealth(req, res) {
  const ai = await checkAiHealth();
  res.json({ status: 'ok', node: 'reachable', ai });
}