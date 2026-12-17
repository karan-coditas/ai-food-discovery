import { API_URL, expect, test } from '../../fixtures/test';
import { AppShellPage } from '../../pages/app-shell.page';

test.describe('platform smoke (D-001)', () => {
  test('D-001: API /health answers ok @smoke', async ({ request }) => {
    const res = await request.get(`${API_URL}/health`);
    expect(res.status()).toBe(200);
    // The service name guards against Playwright reusing another project's server on the same port.
    expect(await res.json()).toMatchObject({ status: 'ok', service: 'dabba-api' });
  });

  test('D-001: app shell loads and reaches the API through the proxy @smoke', async ({ page }) => {
    const shell = new AppShellPage(page);
    await shell.open();
    await shell.expectLoaded();
    await shell.expectApiOk();
  });

  test('D-001: app shell has no serious accessibility violations @smoke', async ({
    page,
    expectNoSeriousA11yViolations,
  }) => {
    const shell = new AppShellPage(page);
    await shell.open();
    await shell.expectApiOk();
    await expectNoSeriousA11yViolations();
  });

  test('D-001: skip link moves focus to main content @smoke', async ({ page, isMobile }) => {
    test.skip(isMobile, 'D-001: keyboard navigation is checked on the desktop project only');
    const shell = new AppShellPage(page);
    await shell.open();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: /skip to content/i })).toBeFocused();
  });
});
