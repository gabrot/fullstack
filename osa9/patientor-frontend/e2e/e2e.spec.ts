import { test, expect } from '@playwright/test';

test('can view patient page and add healthcheck entry', async ({ page }) => {
  // go to home and click the patient link to ensure router and data fetch work
  await page.goto('/');
  // wait for patient list to load and ensure John Doe is present
  await page.waitForSelector('text=John Doe', { timeout: 30000 });
  await page.click('text=John Doe');

  // wait for patient name to appear
  await expect(page.locator('text=John Doe')).toBeVisible({ timeout: 30000 });

  // Fill add entry form (HealthCheck default)
  await page.fill('input[name=date]', '2025-12-20');
  await page.fill('input[name=specialist]', 'Dr E2E');
  await page.fill('input[name=description]', 'E2E test entry');

  // submit
  await page.click('button[type=submit]');

  // entry appears in entries list
  await expect(page.locator('text=E2E test entry')).toBeVisible({ timeout: 15000 });
});