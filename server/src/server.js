import http from 'node:http';
import app from './app.js';
import { env } from './config/env.js';
import { paths } from './config/paths.js';
import { ensureStorageDirs } from './utils/fileHelpers.js';
import { logger } from './utils/logger.js';

async function start() {
  await ensureStorageDirs();

  // We wrap Express in a plain http.Server because Socket.IO (a later step)
  // needs to attach to the same server to share port 5000.
  const server = http.createServer(app);

  server.listen(env.port, () => {
    logger.info(`Server running on http://localhost:${env.port} (${env.nodeEnv})`);
    logger.info(`Storage directory: ${paths.storage}`);
  });

  // Graceful shutdown: stop accepting new connections, let in-flight requests finish.
  const shutdown = (signal) => {
    logger.info(`${signal} received, shutting down...`);
    server.close(() => {
      logger.info('HTTP server closed');
      process.exit(0);
    });
    // Force-exit if something hangs for 10s.
    setTimeout(() => process.exit(1), 10_000).unref();
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

// Last-resort safety nets so a bug never fails silently.
process.on('unhandledRejection', (reason) => logger.error('Unhandled rejection:', reason));
process.on('uncaughtException', (err) => {
  logger.error('Uncaught exception:', err);
  process.exit(1);
});

start().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});