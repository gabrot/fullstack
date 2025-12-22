PART 13 — Completion Notes ✅

Summary
------
This project implements exercises for Part 13 (Sequelize/Postgres):
- Notes endpoints and migrations
- Users (registration) and login with JWTs
- Blogs and reading lists (many-to-many) with migrations
- Sessions storage, token revocation & logout
- Tests (Jest + Supertest) and Dockerized test runner

How to run locally (developer machine)
------------------------------------
1) Install dependencies
   npm install

2) Run migrations (requires a Postgres DB reachable via DATABASE_URL)
   export DATABASE_URL=postgres://postgres:mysecretpassword@localhost:5432/postgres
   npm run migrate

3) Run server
   npm run dev

4) Run tests (fast, uses in-memory sqlite)
   npm test

Dockerized tests (recommended for closer-to-prod verification)
--------------------------------------------------------------
1) Build & run test composition (creates a Postgres container and runs tests inside container)
   ./scripts/run-tests-in-docker.sh

- This brings up a test Postgres instance, applies migrations, runs all tests, and cleans up.

Notes & Tips
-----------
- `npm run migrate` uses Umzug and will wait for the DB to accept connections before applying migrations.
- Tests by default use SQLite in-memory (fast). To run tests against Postgres, use the Docker test flow above.
- `script-answers/` contains example commands and expected outputs for important exercises.

Files of interest
-----------------
- `migrations/` — Umzug migrations
- `models/` — Sequelize models
- `controllers/` — Express controllers and endpoints
- `tests/` — Jest + Supertest integration tests
- `docker-compose.test.yml`, `Dockerfile.test`, `scripts/run-tests-in-docker.sh` — CI-style dockerized test runner

If you want, I can also create short `script-answers` entries for every single exercise number (13.1..13.24) or open a PR. What would you prefer next?