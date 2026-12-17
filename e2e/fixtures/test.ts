import AxeBuilder from '@axe-core/playwright';
import { test as base, expect } from '@playwright/test';

/**
 * Shared fixtures. Add per-persona auth state and API seeding helpers here
 * (synthetic data only, one fresh dataset per test).
 */
export const test = base.extend<{ expectNoSeriousA11yViolations: () => Promise<void> }>({
  expectNoSeriousA11yViolations: async ({ page }, use) => {
    await use(async () => {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length} nodes)`)).toEqual([]);
    });
  },
});

export { expect };

export const API_URL = process.env.E2E_API_URL ?? 'http://localhost:4310';
