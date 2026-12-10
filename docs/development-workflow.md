# Development workflow

## Local setup

1. Install Node.js 24+ and MongoDB 8+, then run `npm install` from the repository root.
2. Copy `.env.example` to `.env`; set a private `JWT_SECRET` with at least 32 characters and the desired `MONGODB_URI`.
3. Start the API with `npm run dev --workspace @devflow/server`.
4. Start the client in another terminal with `npm run dev --workspace @devflow/client`.
5. Register a user, create a workspace, then invite other registered users by email.

The client defaults to `http://localhost:4000/api`. For a different API host, place `VITE_API_URL` in `client/.env` before starting/building the client. `CLIENT_ORIGIN` controls API CORS.

## Verification

- `npm test` runs HTTP boundary tests without requiring MongoDB.
- To run the persistent workflow test, point `MONGODB_TEST_URI` at an isolated disposable database and run `npm test`. It drops that database before and after the test.
- `npm run build` creates the production client in `client/dist`.
- `docker compose up --build` runs MongoDB, API, and the static client container together.

## Change conventions

- Keep workspace membership checks in the workspace service; do not rely on the client to restrict data.
- Validate API inputs with Zod before performing model writes.
- Keep controllers focused on HTTP and delegate cross-model workflows to services.
- Add activity and notification records when a workflow changes team-visible state.
- Do not commit `.env`, credentials, generated `node_modules`, or client build output.
