import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: {
    timeout: 15000
  },
  use: {
    baseURL: 'http://127.0.0.1:5173',
    headless: true,
    actionTimeout: 10000
  },
  webServer: {
    command: 'bash -lc "npm --prefix ../patientor-backend run build && npm --prefix ../patientor-backend run start & npm run build && npm run preview -- --host 127.0.0.1 --port 5173"',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !!process.env.CI,
    timeout: 240_000,
  },
});
