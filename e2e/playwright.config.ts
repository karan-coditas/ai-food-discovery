import { defineConfig, devices } from '@playwright/test';

/**
 * Headless UI/E2E tests (.claude/rules/testing.md, Playwright section).
 * Locally: starts api + web dev servers (reuses them if already running). Postgres must be up.
 * CI: starts the built api and `vite preview`.
 */
const isCI = !!process.env.CI;
const WEB_URL = process.env.E2E_BASE_URL ?? 'http://localhost:5180';
const API_URL = process.env.E2E_API_URL ?? 'http://localhost:4310';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI
    ? [['list'], ['html', { open: 'never' }], ['github']]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: WEB_URL,
    headless: true,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: [
    {
      command: isCI ? 'npm run start -w @dabba/api' : 'npm run dev -w @dabba/api',
      cwd: '..',
      url: `${API_URL}/health`,
      reuseExistingServer: !isCI,
      timeout: 60_000,
      stdout: 'ignore',
      stderr: 'pipe',
    },
    {
      command: isCI ? 'npm run preview -w @dabba/web' : 'npm run dev -w @dabba/web',
      cwd: '..',
      url: WEB_URL,
      reuseExistingServer: !isCI,
      timeout: 60_000,
      stdout: 'ignore',
      stderr: 'pipe',
    },
  ],
});
