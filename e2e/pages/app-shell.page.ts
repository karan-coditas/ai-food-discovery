import { expect, type Page } from '@playwright/test';

/** Page object for the platform shell. Module screens get one file each: scr-nnn-<slug>.page.ts */
export class AppShellPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async expectLoaded() {
    await expect(this.page.getByTestId('app-header')).toBeVisible();
    await expect(this.page.getByRole('main')).toBeVisible();
  }

  async expectApiOk() {
    await expect(this.page.getByTestId('app-api-status')).toHaveText(/API ok/);
  }
}
