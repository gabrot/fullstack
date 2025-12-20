import { test, expect } from '@playwright/test';

test('can view patient page and add healthcheck entry', async ({ page }) => {
  await page.goto('/patients/1');
  await expect(page.locator('h2')).toHaveText(/John Doe/);

  // Fill add entry form (HealthCheck default)
  await page.fill('input[name=date]', '2025-12-20');
  await page.fill('input[name=specialist]', 'Dr E2E');
  await page.fill('input[name=description]', 'E2E test entry');

  // submit
  await page.click('button[type=submit]');

  // entry appears in entries list
  await expect(page.locator('text=E2E test entry')).toBeVisible();
});