import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  API_HOST: z.string().default('0.0.0.0'),
  API_PORT: z.coerce.number().int().positive().default(4310),
  CORS_ORIGIN: z.string().default('http://localhost:5180'),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  SERVICE_VERSION: z.string().default('0.0.0'),
});

export type Config = z.infer<typeof configSchema>;

/** Load `.env` from the repo root when present (local dev only; cloud envs inject variables). */
export function loadDotEnv(): void {
  const envPath = fileURLToPath(new URL('../../../.env', import.meta.url));
  if (existsSync(envPath)) process.loadEnvFile(envPath);
}

/** Validate configuration at boot and fail fast with a readable message (never prints values). */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const parsed = configSchema.safeParse(env);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`Invalid configuration: ${problems}`);
  }
  return parsed.data;
}
