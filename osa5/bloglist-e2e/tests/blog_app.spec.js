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

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByLabel('username').fill('mluukkai');
      await page.getByLabel('password').fill('salainen');
      await page.getByRole('button', { name: 'login' }).click();
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible();
    });

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('button', { name: 'create new blog' }).click();
      await page.getByPlaceholder('title').fill('Test Blog Title');
      await page.getByPlaceholder('author').fill('Test Author');
      await page.getByPlaceholder('url').fill('http://testurl.com');
      await page.getByRole('button', { name: 'create' }).click();

      await expect(page.getByText('Test Blog Title Test Author')).toBeVisible();
    });

    test.describe('and a blog exists', () => {
      test.beforeEach(async ({ page }) => {
        await page.getByRole('button', { name: 'create new blog' }).click();
        await page.getByPlaceholder('title').fill('Test Blog Title');
        await page.getByPlaceholder('author').fill('Test Author');
        await page.getByPlaceholder('url').fill('http://testurl.com');
        await page.getByRole('button', { name: 'create' }).click();
        await expect(page.getByText('Test Blog Title Test Author')).toBeVisible();
      });

      test('a blog can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'view' }).click();
        await expect(page.getByText('likes 0')).toBeVisible();
        await page.getByRole('button', { name: 'like' }).click();
        await expect(page.getByText('likes 1')).toBeVisible();
      });

      test('the user who created a blog can delete it', async ({ page }) => {
        await page.getByRole('button', { name: 'view' }).click();
        page.on('dialog', (dialog) => dialog.accept());
        await page.getByRole('button', { name: 'remove' }).click();
        await expect(page.getByText('Test Blog Title Test Author')).not.toBeVisible();
      });

      test('only the creator sees the delete button', async ({ page, request }) => {
        await request.post('http://localhost:3003/api/users', {
          data: { name: 'Other User', username: 'otheruser', password: 'secret' },
        });

        await page.getByRole('button', { name: 'logout' }).click();
        await page.getByLabel('username').fill('otheruser');
        await page.getByLabel('password').fill('secret');
        await page.getByRole('button', { name: 'login' }).click();
        await expect(page.getByText('Other User logged in')).toBeVisible();

        await page.getByRole('button', { name: 'view' }).click();
        await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible();
      });
    });

    test('blogs are ordered by likes, most liked first', async ({ page }) => {
      // Create three blogs
      const blogs = [
        { title: 'Blog with least likes', author: 'A1', url: 'http://a.com' },
        { title: 'Blog with most likes', author: 'A2', url: 'http://b.com' },
        { title: 'Blog with middle likes', author: 'A3', url: 'http://c.com' },
      ];

      for (const blog of blogs) {
        await page.getByRole('button', { name: 'create new blog' }).click();
        await page.getByPlaceholder('title').fill(blog.title);
        await page.getByPlaceholder('author').fill(blog.author);
        await page.getByPlaceholder('url').fill(blog.url);
        await page.getByRole('button', { name: 'create' }).click();
        await expect(page.getByText(`${blog.title} ${blog.author}`)).toBeVisible();
      }

      // Like "Blog with most likes" 3 times
      const blogElements = page.locator('div').filter({ hasText: /Blog with most likes/ }).first();
      await blogElements.getByRole('button', { name: 'view' }).click();
      for (let i = 0; i < 3; i++) {
        await blogElements.getByRole('button', { name: 'like' }).click();
        await expect(blogElements.getByText(`likes ${i + 1}`)).toBeVisible();
      }
      await blogElements.getByRole('button', { name: 'hide' }).click();

      // Like "Blog with middle likes" 1 time
      const middleBlog = page.locator('div').filter({ hasText: /Blog with middle likes/ }).first();
      await middleBlog.getByRole('button', { name: 'view' }).click();
      await middleBlog.getByRole('button', { name: 'like' }).click();
      await expect(middleBlog.getByText('likes 1')).toBeVisible();
      await middleBlog.getByRole('button', { name: 'hide' }).click();

      // Verify order: most liked first
      const allBlogs = await page.locator('div[style*="border"]').allTextContents();
      const blogTexts = allBlogs.map((t) => t.trim());

      expect(blogTexts[0]).toContain('Blog with most likes');
      expect(blogTexts[1]).toContain('Blog with middle likes');
      expect(blogTexts[2]).toContain('Blog with least likes');
    });
  });
});
