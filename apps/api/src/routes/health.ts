import { ErrorCode, type HealthResponse, type ReadinessResponse } from '@dabba/shared';
import type { FastifyInstance } from 'fastify';
import { pingDb, type Db } from '../db/pool.js';
import { envelope } from '../http/errors.js';

/** Liveness (/health) and readiness (/ready, checks the database). Used by the load balancer and CI. */
export function registerHealthRoutes(app: FastifyInstance, deps: { db: Db; version: string }): void {
  app.get('/health', async (): Promise<HealthResponse> => ({
    status: 'ok',
    service: 'dabba-api',
    version: deps.version,
  }));

  app.get('/ready', async (req, reply) => {
    try {
      await pingDb(deps.db);
      const body: ReadinessResponse = { status: 'ready', checks: { database: 'ok' } };
      return body;
    } catch (err) {
      req.log.warn({ err }, 'readiness check failed: database unreachable');
      return reply
        .status(503)
        .send(envelope(ErrorCode.DEPENDENCY_UNAVAILABLE, 'Database unreachable', undefined, req.id));
    }
  });
}
