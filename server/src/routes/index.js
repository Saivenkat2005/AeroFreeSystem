import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import * as workspaces from '../controllers/workspaceController.js';
import * as projects from '../controllers/projectController.js';
import * as tasks from '../controllers/taskController.js';
import * as notifications from '../controllers/notificationController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);
router.get('/auth/me', authenticate, auth.currentUser);
router.get('/workspaces', authenticate, workspaces.index);
router.post('/workspaces', authenticate, workspaces.create);
router.get('/workspaces/:workspaceId', authenticate, workspaces.show);
router.patch('/workspaces/:workspaceId', authenticate, workspaces.update);
router.delete('/workspaces/:workspaceId', authenticate, workspaces.deleteWorkspace);
router.get('/workspaces/:workspaceId/members', authenticate, workspaces.members);
router.post('/workspaces/:workspaceId/members', authenticate, workspaces.invite);
router.delete('/workspaces/:workspaceId/members/:userId', authenticate, workspaces.remove);
router.get('/workspaces/:workspaceId/projects', authenticate, projects.index);
router.post('/workspaces/:workspaceId/projects', authenticate, projects.create);
router.patch('/workspaces/:workspaceId/projects/:projectId', authenticate, projects.update);
router.delete('/workspaces/:workspaceId/projects/:projectId', authenticate, projects.remove);
router.get('/workspaces/:workspaceId/tasks', authenticate, tasks.index);
router.post('/workspaces/:workspaceId/tasks', authenticate, tasks.create);
router.patch('/workspaces/:workspaceId/tasks/:taskId', authenticate, tasks.update);
router.delete('/workspaces/:workspaceId/tasks/:taskId', authenticate, tasks.remove);
router.get('/workspaces/:workspaceId/task-options', authenticate, tasks.projectOptions);
router.get('/tasks/:taskId/comments', authenticate, tasks.comments);
router.post('/tasks/:taskId/comments', authenticate, tasks.addComment);
router.get('/workspaces/:workspaceId/analytics', authenticate, workspaces.analytics);
router.get('/workspaces/:workspaceId/activity', authenticate, workspaces.activity);
router.get('/notifications', authenticate, notifications.index);
router.patch('/notifications/:notificationId/read', authenticate, notifications.markRead);

export default router;
