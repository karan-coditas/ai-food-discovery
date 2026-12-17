import type { LoggerOptions } from 'pino';
import type { Config } from './config.js';

/**
 * Structured JSON logs with personal data masked (.claude/rules/security.md).
 * Add new redact paths whenever a request/response carries personal data.
 */
export function loggerOptions(config: Pick<Config, 'LOG_LEVEL'>): LoggerOptions {
  return {
    level: config.LOG_LEVEL,
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'res.headers["set-cookie"]',
        '*.phone',
        '*.email',
        '*.address',
        '*.otp',
        '*.token',
        '*.password',
      ],
      censor: '[redacted]',
    },
  };
}
