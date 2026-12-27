import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/errors.js';

// Runs when no route matched. Registered AFTER all routes.
export function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

// ERROR MIDDLEWARE CONCEPT:
// Express recognizes error handlers by their 4 arguments (err, req, res, next).
// You must declare all 4 even if you don't use `next`, or Express treats it as normal middleware.
// Anything thrown (or passed to next(err)) in any route/middleware lands here.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // AppError uses statusCode; body-parser errors (e.g. bad JSON) use status.
  const statusCode = err.statusCode ?? err.status ?? 500;

  if (statusCode >= 500) {
    logger.error(err);
  } else {
    logger.warn(`${statusCode} ${err.message}`);
  }

  res.status(statusCode).json({
    error: {
      message: statusCode >= 500 && env.isProd ? 'Internal server error' : err.message,
      ...(err.details && { details: err.details }),
      // Only leak stack traces during development.
      ...(!env.isProd && { stack: err.stack }),
    },
  });
}