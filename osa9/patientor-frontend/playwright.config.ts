import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  expect: {
    timeout: 30000
  },
  use: {
    baseURL: 'http://127.0.0.1:5173',
    headless: true,
    actionTimeout: 30000
  },
  webServer: {
    command: 'bash -lc "if lsof -tiTCP:3004 -sTCP:LISTEN >/dev/null 2>&1; then echo backend already running; else npm --prefix ../patientor-backend run build && nohup npm --prefix ../patientor-backend run start > /dev/null 2>&1 & fi; npm run build && nohup npm run preview -- --host 127.0.0.1 --port 5173 > /dev/null 2>&1 & until curl -sS http://127.0.0.1:5173 -f >/dev/null 2>&1; do sleep 1; done; until curl -sS http://127.0.0.1:3004/api/ping -f >/dev/null 2>&1; do sleep 1; done"',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !!process.env.CI,
    timeout: 300_000,
  },
});
