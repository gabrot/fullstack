const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:5317' },
  webServer: [
    {
      command: 'node tests/e2e_server.js',
      cwd: '../../osa4/blogilista',
      url: 'http://127.0.0.1:3303/api/blogs',
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5317 --strictPort',
      cwd: '../blogilista-frontend',
      env: { BLOG_API: 'http://127.0.0.1:3303' },
      url: 'http://127.0.0.1:5317',
    },
  ],
});
