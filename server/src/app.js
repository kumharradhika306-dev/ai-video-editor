import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import aiRoutes from './routes/ai.js'; // NEW

const app = express();

app.use(requestLogger);
app.use(cors({ origin: env.clientUrl }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'node-server',
    env: env.nodeEnv,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', aiRoutes); // NEW: /api + /ai-health = /api/ai-health

app.use(notFound);
app.use(errorHandler);

export default app;