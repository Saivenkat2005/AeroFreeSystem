# Database schema

All models use Mongoose timestamps. References are ObjectIds; services enforce that workspace-owned references belong to the same workspace before writes.

| Model | Main references | Purpose and indexes |
| --- | --- | --- |
| `User` | — | Name, normalized unique email, hidden password hash. |
| `Workspace` | `owner → User` | Shared team space and settings. |
| `WorkspaceMember` | `workspace → Workspace`, `user → User` | Role membership; unique compound index on workspace/user. |
| `Project` | `workspace → Workspace`, `createdBy → User` | Project name, description, active/on-hold/completed status, optional due date; indexed by workspace. |
| `Task` | `workspace → Workspace`, `project → Project`, `assignee → User`, `createdBy → User` | Status, priority, deadline and task content; workspace/status/deadline index. |
| `Comment` | `task → Task`, `author → User` | Task discussions; indexed by task. |
| `Notification` | `recipient → User`, `workspace → Workspace`, optional `task → Task` | Assignment and comment notifications with optional read timestamp; indexed by recipient/read state/date. |
| `ActivityLog` | `workspace → Workspace`, `actor → User`, entity ID/type | Workspace activity history, indexed by workspace. |

Projects belong to one workspace. Tasks reference both their project and workspace, allowing the service to verify both sides of that relationship. A task may have no assignee or due date. Deleting a project or workspace removes its child tasks and associated comments/notifications so those records do not become orphaned.

Project progress is derived as `completed tasks / all project tasks`; task counts are not copied onto the Project document. Team productivity is likewise calculated from task assignment and status.
