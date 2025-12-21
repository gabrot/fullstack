import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
  },
  webServer: {
    command: 'bash -lc "npm --prefix ../patientor-backend run build && npm --prefix ../patientor-backend run start & npm run build && npm run preview -- --port 5173"',
    url: 'http://localhost:5173',
    reuseExistingServer: !!process.env.CI,
    timeout: 180_000,
  },
});
