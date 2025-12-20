# puhlu_backend (osa3) 🔧

Simple Express backend for the phonebook (Full Stack Open — osa 3 exercises).

## Local setup

1. Install dependencies:

   npm --prefix . install

2. Create `.env` from `.env.example` and set `MONGODB_URI` (for local development you can use a local MongoDB).

3. Run tests:

   npm --prefix . test

4. Start server (defaults to port 3001):

   npm --prefix . start

   For development with auto-restart, you can use:

   npm --prefix . run dev

## Deployment notes

- A `Procfile` is included for Heroku deployment (`web: node index.js`).
- Ensure `MONGODB_URI` is set in your production environment (Heroku config vars, for example).
- The app reads `MONGODB_URI` from the environment via `dotenv` when present.

## API endpoints

- GET /api/persons — list all persons
- GET /api/persons/:id — get person by id
- POST /api/persons — add a person (JSON body must contain `name` and `number`, `name` must be unique)
- DELETE /api/persons/:id — delete person

## Notes

- The backend uses in-memory data (no database). Running tests or restarting the server resets data to the initial sample set.
- Further improvements: add persistent storage, validation with a library (e.g., Zod), and logging configuration.
