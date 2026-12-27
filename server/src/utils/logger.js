// A tiny logger so every message has a timestamp and level.
// Later you could swap this for pino or winston without touching the rest of the code.
const format = (level, args) => [`[${new Date().toISOString()}] ${level}:`, ...args];

export const logger = {
  info: (...args) => console.log(...format('INFO', args)),
  warn: (...args) => console.warn(...format('WARN', args)),
  error: (...args) => console.error(...format('ERROR', args)),
  debug: (...args) => {
    if (process.env.NODE_ENV !== 'production') console.debug(...format('DEBUG', args));
  },
};


