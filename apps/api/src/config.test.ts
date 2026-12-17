import { describe, expect, it } from 'vitest';
import { loadConfig } from './config.js';

describe('loadConfig (D-001 platform scaffold)', () => {
  it('D-001: applies defaults when only DATABASE_URL is set', () => {
    const config = loadConfig({ DATABASE_URL: 'postgres://u:p@localhost:5432/db' });
    expect(config.API_PORT).toBe(4310);
    expect(config.NODE_ENV).toBe('development');
  });

  it('D-001: fails fast without printing secret values', () => {
    expect(() => loadConfig({ DATABASE_URL: 'mysql://u:hunter2@localhost/db' })).toThrow(/DATABASE_URL/);
    expect(() => loadConfig({ DATABASE_URL: 'mysql://u:hunter2@localhost/db' })).not.toThrow(/hunter2/);
  });
});
