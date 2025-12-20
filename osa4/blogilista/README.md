# Blogilista (Osa 4 exercises)

This folder implements Full Stack Open part 4 exercises (4.1–4.23).

Setup:

- Copy `.env.example` to `.env` and set `MONGODB_URI`, `TEST_MONGODB_URI`, `SECRET`, and `PORT` as needed.
- Install dependencies: `npm install`
- Run tests: `npm test`
- Run dev server: `npm run dev`

Notes:

- The test environment uses `NODE_ENV=test` and will use `TEST_MONGODB_URI` or a local mongodb `mongodb://127.0.0.1/blogilista-test` if not set.
- Token secret is required for login (set `SECRET` in `.env`).
