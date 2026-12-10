# DevFlow

DevFlow is a full-stack project and team collaboration platform built around workspaces, projects, and assigned tasks. It includes a React dashboard and a REST API backed by MongoDB; the UI and API use the same persistent data rather than mock services.

## What’s included

- Account registration, login, signed JWT sessions, and password hashing with bcrypt.
- Workspaces with owner, admin, and member roles; admins can add existing DevFlow accounts.
- Projects with editable details, status, due dates, deletion, and completion progress calculated from their tasks.
- Tasks with editable status/priority/deadline/assignee, deletion, comments, and search/filter/pagination.
- Assignment and comment notifications, workspace activity, team productivity, and overdue-task metrics.
- Workspace-scoped authorization, request validation, centralized errors, and security headers.
- Responsive React screens for the dashboard, projects, task board, team, notifications, analytics, and settings.

Workspace invites currently require the invitee to have registered first. Email delivery, password reset, and account deletion are not implemented. Logging out removes the browser’s JWT; tokens otherwise expire according to `JWT_EXPIRES_IN`.

## Technology

| Area | Stack |
| --- | --- |
| Client | React 19, Vite 8, React Router 7, Tailwind CSS 4, Axios, Recharts |
| API | Node.js 24+, Express 5, JWT, bcryptjs, Zod, Helmet |
| Database | MongoDB 8+, Mongoose 9 |
| Tests | Node.js test runner, Supertest, optional MongoDB integration tests |
| Containers | Docker and Docker Compose |

## Architecture

The monorepo separates browser UI (`client/`) from the REST API and persistence layer (`server/`). Express routes map to controllers; controllers validate requests and delegate workspace and task rules to services. Services use Mongoose models and shared activity helpers. Authentication middleware attaches the user identity, and workspace membership is checked before workspace-owned data is read or changed.

See [architecture](docs/architecture.md), [database schema](docs/database-schema.md), [API reference](docs/api-documentation.md), and [development workflow](docs/development-workflow.md).

## Requirements

- Node.js 24 or newer and npm 11 or newer (Vite 8 requires Node 20.19+).
- MongoDB 8 or a Docker installation with Docker Compose.

## Local development

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env`. Set `MONGODB_URI` and replace `JWT_SECRET` with a random value of at least 32 characters. For example:

   ```sh
   cp .env.example .env
   openssl rand -base64 32
   ```

   Put the generated value in `.env`; do not commit that file.

3. Start the API and client in separate terminals:

   ```sh
   npm run dev --workspace @devflow/server
   npm run dev --workspace @devflow/client
   ```

   The API listens on `http://localhost:4000`; the client is at `http://localhost:5173`. The client defaults to `http://localhost:4000/api`. Set `VITE_API_URL` in `client/.env` if the API is hosted elsewhere.

## Docker Compose

Configure `.env` as above, then start MongoDB, the API, and client:

```sh
docker compose up --build
```

Open `http://localhost:5173`. Stop the services with `docker compose down`; add `-v` only when you intend to delete the MongoDB data volume.

## Tests and production build

Run API and validation tests (no running database required):

```sh
npm test
```

To run the end-to-end API workflow against a dedicated MongoDB test database, set `MONGODB_TEST_URI` first. The integration test drops that database before and after the run:

```sh
MONGODB_TEST_URI=mongodb://localhost:27017/devflow_test npm test
```

Do not point `MONGODB_TEST_URI` at a database containing data you need.

Build the client:

```sh
npm run build
```

## Screenshots

Screenshots are not included yet. Start the app using the instructions above to explore the interface.

## Publish to a new public GitHub repository

Create an empty public repository on GitHub, then replace `<your-user>` and `<new-repository>` below:

```sh
git remote add origin https://github.com/<your-user>/<new-repository>.git
git branch -M main
git push -u origin main
```

Never publish `.env` or other credentials.
