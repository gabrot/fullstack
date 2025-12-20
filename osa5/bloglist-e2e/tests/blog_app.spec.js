const { test, expect, beforeEach } = require('@playwright/test');

test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset');
    await request.post('http://localhost:3003/api/users', {
      data: { name: 'Matti Luukkainen', username: 'mluukkai', password: 'salainen' },
    });
    await page.goto('http://localhost:5173');
  });

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('Log in to application')).toBeVisible();
  });

  test('succeeds with correct credentials', async ({ page }) => {
    await page.getByLabel('username').fill('mluukkai');
    await page.getByLabel('password').fill('salainen');
    await page.getByRole('button', { name: 'login' }).click();

    await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible();
  });

  test('fails with wrong credentials', async ({ page }) => {
    await page.getByLabel('username').fill('mluukkai');
    await page.getByLabel('password').fill('wrong');
    await page.getByRole('button', { name: 'login' }).click();
    const errorDiv = page.locator('.error');
    await expect(errorDiv).toContainText('wrong credentials');
  });
});
