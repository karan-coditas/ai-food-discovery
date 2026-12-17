import { buildApp } from './app.js';
import { loadConfig, loadDotEnv } from './config.js';
import { createPool } from './db/pool.js';

loadDotEnv();
const config = loadConfig();
const db = createPool(config.DATABASE_URL);
const app = await buildApp({ config, db });

const shutdown = async (signal: string) => {
  app.log.info({ signal }, 'shutting down');
  await app.close();
  await db.end();
  process.exit(0);
};
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

await app.listen({ host: config.API_HOST, port: config.API_PORT });
