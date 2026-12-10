const { test, expect } = require('@playwright/test');

const login = async (page, username = 'reader', password = 'secret') => {
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByLabel('username').fill(username);
  await page.getByLabel('password').fill(password);
  await page.getByRole('button', { name: 'login' }).click();
};

const create = async (page, title) => {
  await page.getByRole('link', { name: 'New blog' }).click();
  await page.getByLabel('title').fill(title);
  await page.getByLabel('author').fill('Writer');
  await page.getByLabel('url').fill('https://example.org/');
  await page.getByRole('button', { name: 'create' }).click();
  await expect(page.getByRole('link', { name: title + ' Writer' })).toBeVisible();
};

test.beforeEach(async ({ request, page }) => {
  await expect(await request.post('/api/testing/reset')).toBeOK();
  for (const username of ['reader', 'other']) {
    await expect(
      await request.post('/api/users', {
        data: { name: username, username, password: 'secret' },
      })
    ).toBeOK();
  }
  await page.goto('/');
});

test('the login form opens from the public list', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('loggedBlogAppUser', '{'));
  await page.reload();
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(page.getByText('Log in to application')).toBeVisible();
});

test('a session survives reload and ends on logout', async ({ page }) => {
  await login(page);
  await expect(page.getByText('reader logged in')).toBeVisible();
  await page.getByRole('link', { name: 'New blog' }).click();
  await expect(page.getByLabel('title')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('title')).toBeVisible();
  await page.getByRole('button', { name: 'logout' }).click();
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
  await expect(page.getByText('reader logged in')).toHaveCount(0);
});

test('wrong password leaves the user logged out', async ({ page }) => {
  await login(page, 'reader', 'wrong');
  await expect(page.getByRole('alert')).toHaveText('wrong credentials');
  await expect(page.getByText('reader logged in')).toHaveCount(0);
});

test.describe('signed in', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
    await create(page, 'First');
  });

  test('a new blog appears on the list after reload', async ({ page }) => {
    await page.reload();
    await expect(page.getByRole('link', { name: 'First Writer' })).toBeVisible();
  });

  test('two likes persist and keep the author and removal action', async ({ page }) => {
    await page.getByText('First Writer').click();
    for (const n of [1, 2]) {
      await page.getByRole('button', { name: 'like' }).click();
      await expect(page.getByText('likes ' + n)).toBeVisible();
    }
    await expect(page.getByText('Added by reader')).toBeVisible();
    await expect(page.getByRole('button', { name: 'remove' })).toBeVisible();
    await page.reload();
    await expect(page.getByText('likes 2')).toBeVisible();
  });

  test('creator can remove the blog and returns to the list', async ({ page }) => {
    await page.getByText('First Writer').click();
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'remove' }).click();
    await expect(page.getByRole('heading', { name: 'Reading list' })).toBeVisible();
    await expect(page.getByText('First Writer')).toHaveCount(0);
  });

  test('only the creator can remove a blog', async ({ page }) => {
    await page.getByRole('button', { name: 'logout' }).click();
    await page.getByText('First Writer').click();
    await expect(page.getByText('likes 0')).toBeVisible();
    await expect(page.getByRole('button')).toHaveCount(0);
    await login(page, 'other');
    await page.getByText('First Writer').click();
    await page.getByRole('button', { name: 'like' }).click();
    await expect(page.getByText('likes 1')).toBeVisible();
    await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0);
  });

  test('blogs stay sorted by likes after reload', async ({ page }) => {
    await create(page, 'Second');
    await create(page, 'Third');
    for (const [title, likes] of [
      ['Second', 1],
      ['Third', 2],
    ]) {
      const row = page.getByRole('article').filter({ hasText: title + ' Writer' });
      await row.getByRole('button', { name: 'view' }).click();
      for (let count = 1; count <= likes; count++) {
        await row.getByRole('button', { name: 'like' }).click();
        await expect(row.getByText('likes ' + count)).toBeVisible();
      }
    }
    const titles = page.getByRole('article').getByRole('link');
    const order = ['Third Writer', 'Second Writer', 'First Writer'];
    await expect(titles).toHaveText(order);
    await page.reload();
    await expect(titles).toHaveText(order);
  });
});
