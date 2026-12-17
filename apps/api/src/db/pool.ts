import pg from 'pg';

export type Db = pg.Pool;

export function createPool(connectionString: string, options: Partial<pg.PoolConfig> = {}): Db {
  return new pg.Pool({
    connectionString,
    max: 10,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 30_000,
    ...options,
  });
}

/** Cheap connectivity probe for the readiness endpoint. */
export async function pingDb(db: Db): Promise<void> {
  await db.query('select 1');
}
