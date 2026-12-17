import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../app.js';
import { loadConfig, loadDotEnv } from '../config.js';
import { createPool, type Db } from '../db/pool.js';

// Integration test: needs Postgres (docker compose up -d db, or the CI service).
loadDotEnv();
const config = { ...loadConfig(), LOG_LEVEL: 'silent' as const };

describe('health and readiness (D-001 platform scaffold)', () => {
  let db: Db;
  let app: FastifyInstance;

  beforeAll(async () => {
    db = createPool(config.DATABASE_URL);
    app = await buildApp({ config, db });
  });

  afterAll(async () => {
    await app.close();
    await db.end();
  });

  it('D-001: GET /health returns ok', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ status: 'ok', service: 'dabba-api' });
  });

  it('D-001: GET /ready returns ready when the database answers', async () => {
    const res = await app.inject({ method: 'GET', url: '/ready' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ready', checks: { database: 'ok' } });
  });

  it('D-001: GET /ready returns 503 DEPENDENCY_UNAVAILABLE when the database is down', async () => {
    const deadDb = createPool('postgres://nobody:nothing@127.0.0.1:1/none', { connectionTimeoutMillis: 500 });
    const deadApp = await buildApp({ config, db: deadDb });
    const res = await deadApp.inject({ method: 'GET', url: '/ready' });
    expect(res.statusCode).toBe(503);
    expect(res.json().error.code).toBe('DEPENDENCY_UNAVAILABLE');
    await deadApp.close();
    await deadDb.end();
  });

  it('D-001: unknown routes return the error envelope with a request id', async () => {
    const res = await app.inject({ method: 'GET', url: '/nope', headers: { 'x-request-id': 'test-req-1' } });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({
      error: { code: 'NOT_FOUND', message: 'Route not found', requestId: 'test-req-1' },
    });
  });
});
