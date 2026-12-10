# Architecture

## Runtime modules

```text
Browser
  React routes and pages
    Auth context and Axios client
      /api REST routes
        Authentication middleware
        Request controllers
          Workspace and task services
            Mongoose models
        Activity and notification records
          MongoDB
```

The client contains page-level workflows in `client/src/App.jsx`, shared authentication in `client/src/auth.jsx`, and a single Axios client in `client/src/api.js`. The API base URL can be configured through `VITE_API_URL`. The client sends its signed token in the `Authorization` request header; unauthorized API responses clear the local token and return the user to login. The API applies a general request limit plus a stricter authentication-attempt limit.

Express routes live in `server/src/routes/index.js`. Routes apply shared authentication middleware before protected controllers. Controllers handle HTTP details and use Zod schemas from `server/src/validators/` to reject invalid payloads. Workspace membership and role decisions are centralized in `workspaceService.js`; task creation and assignment behavior is in `taskService.js`. Services/controllers persist domain records through the Mongoose models in `server/src/models/`.

## Request flows

### Authenticated workspace request

1. The client attaches its JWT in `client/src/api.js`.
2. `authenticate` verifies the token signature and expiry, then sets `req.user.id`.
3. A controller asks the workspace service to confirm membership or admin rights.
4. The service reads only records scoped to that workspace and returns the result in the common `{ success, data }` shape.
5. Central error middleware converts known application and validation errors into `{ success: false, error: { message } }`.

### Task assignment and collaboration

1. A task request is validated and its project is checked against the selected workspace.
2. If the task is assigned, the assignee must be a workspace member.
3. The task service saves the task, creates a notification for a newly assigned member, and records an activity event.
4. A task comment creates a Comment and activity event; if a different member is assigned, that person is notified.
5. Analytics and project progress read persisted tasks rather than maintaining duplicate counters.

## Authorization boundaries

Users can access a workspace only when a `WorkspaceMember` record exists. Owners and admins can update workspace/project settings, invite teammates, and manage members; only the owner can delete a workspace. Task creation, updates, deletion, comments, project viewing, and workspace analytics are available to members. Every task and project lookup includes its workspace scope or checks that scope before mutation. The client hides workspace/project administration controls from members, while the API remains authoritative for every permission check.

## Error and configuration handling

`server/src/utils/errors.js` defines expected HTTP errors. Zod schemas reject invalid values at the request boundary. The API limits JSON bodies, uses Helmet security headers, and restricts CORS to `CLIENT_ORIGIN`. `server/src/index.js` refuses to start without `MONGODB_URI` and a `JWT_SECRET` of at least 32 characters.
