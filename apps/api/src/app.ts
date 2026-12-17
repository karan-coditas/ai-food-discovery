import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import Fastify, { type FastifyInstance } from 'fastify';
import type { Config } from './config.js';
import type { Db } from './db/pool.js';
import { registerErrorHandling } from './http/errors.js';
import { loggerOptions } from './logger.js';
import { registerHealthRoutes } from './routes/health.js';

export interface AppDeps {
  config: Pick<Config, 'LOG_LEVEL' | 'CORS_ORIGIN' | 'SERVICE_VERSION'>;
  db: Db;
}

/**
 * Build the Fastify app without listening, so tests can use `app.inject()`.
 * Business modules register under src/modules/<module>/ (route → service → repository).
 */
export async function buildApp({ config, db }: AppDeps): Promise<FastifyInstance> {
  const app = Fastify({
    logger: loggerOptions(config),
    genReqId: () => crypto.randomUUID(),
    requestIdHeader: 'x-request-id',
  });

  await app.register(helmet);
  await app.register(cors, { origin: config.CORS_ORIGIN.split(',').map((o) => o.trim()), credentials: true });
  registerErrorHandling(app);
  registerHealthRoutes(app, { db, version: config.SERVICE_VERSION });

  return app;
}
