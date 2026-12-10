# API reference

Base URL: `http://localhost:4000/api`. Protected routes require a valid access token in the `Authorization` request header. The API allows up to 300 requests per IP per 15 minutes; authentication routes allow 10 per IP in that window. Successful responses use `{ "success": true, "data": ... }`; errors use `{ "success": false, "error": { "message": "..." } }`.

## Authentication

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Create account (`name`, `email`, `password`, minimum 8 characters). |
| `POST` | `/auth/login` | Public | Authenticate with `email` and `password`; returns a JWT and public user fields. |
| `GET` | `/auth/me` | User | Return the current user profile. |

## Workspaces and members

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET`, `POST` | `/workspaces` | User | List memberships; create a workspace. |
| `GET`, `PATCH`, `DELETE` | `/workspaces/:workspaceId` | Member; admin for update, owner for delete | Read/update a workspace or cascade-delete it. |
| `GET`, `POST` | `/workspaces/:workspaceId/members` | Member; admin to invite | List members or add an existing user by email with `admin`/`member` role. |
| `DELETE` | `/workspaces/:workspaceId/members/:userId` | Admin | Remove a non-owner member. |

## Projects and tasks

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET`, `POST` | `/workspaces/:workspaceId/projects` | Member | List projects with derived progress; create a project. |
| `PATCH`, `DELETE` | `/workspaces/:workspaceId/projects/:projectId` | Admin | Update status/details or delete the project and its tasks. |
| `GET`, `POST` | `/workspaces/:workspaceId/tasks` | Member | List or create tasks. |
| `PATCH`, `DELETE` | `/workspaces/:workspaceId/tasks/:taskId` | Member | Update or delete a task. |
| `GET` | `/workspaces/:workspaceId/task-options` | Member | List active projects and workspace members for task forms. |
| `GET`, `POST` | `/tasks/:taskId/comments` | Member of task workspace | List comments or add a comment. |

Task listing accepts `project`, `status`, `assignee`, `search`, `page`, and `limit`. Search matches task titles; page defaults to 1 and limit defaults to 50 (maximum 100). Tasks accept status `todo`, `in-progress`, `done`; priority `low`, `medium`, `high`.

## Notifications, activity, analytics

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/notifications` | User | List the current user's 50 most recent notifications. |
| `PATCH` | `/notifications/:notificationId/read` | Recipient | Mark a notification read. |
| `GET` | `/workspaces/:workspaceId/activity` | Member | List recent activity (`limit`, maximum 100). |
| `GET` | `/workspaces/:workspaceId/analytics` | Member | Project/task counts, overdue tasks, and assigned-member productivity. |
| `GET` | `/health` | Public | API liveness check. |

Registration and login return tokens with the configured `JWT_EXPIRES_IN` (default `1d`). The API is stateless; the browser logs out by deleting its token.
