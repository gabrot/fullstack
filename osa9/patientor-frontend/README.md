# Patientor Frontend — E2E and tests

Run unit tests:

```bash
npm test
```

Run Playwright E2E (builds backend and frontend, starts servers and runs tests):

```bash
npm run e2e
```

For local debugging with dev servers (starts backend dev and frontend Vite dev):

```bash
npm run e2e:dev
# in another terminal
npx playwright test -g "can view patient"
```

Notes:
- Ensure no other services are listening on ports 3004 (backend) and 5173 (frontend preview) when running `npm run e2e`.
- CI runs the Playwright tests in the `e2e` job.
