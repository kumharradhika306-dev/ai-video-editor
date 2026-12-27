import { logger } from '../utils/logger.js';

// MIDDLEWARE CONCEPT:
// A middleware is a function (req, res, next) that runs between "request arrives"
// and "response sent". Call next() to pass control to the next middleware.
// If you never call next() or send a response, the request hangs.
export function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();

  // 'finish' fires when the response has been fully sent,
  // so we can measure how long the whole request took.
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms.toFixed(1)}ms)`);
  });

  next();
}