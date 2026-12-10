import Task from '../models/Task.js';
import Project from '../models/Project.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import Notification from '../models/Notification.js';
import { getWorkspaceAccess } from './workspaceService.js';
import { badRequest, notFound } from '../utils/errors.js';
import { logActivity } from '../utils/activity.js';

export async function createTask(workspaceId, userId, projectId, data) {
  await getWorkspaceAccess(workspaceId, userId);
  const project = await Project.findOne({ _id: projectId, workspace: workspaceId });
  if (!project) throw notFound('Project not found');
  if (data.assignee) await assertMember(workspaceId, data.assignee);
  const task = await Task.create({
    ...data, project: projectId, workspace: workspaceId, createdBy: userId
  });
  if (task.assignee) {
    await Notification.create({
      recipient: task.assignee, workspace: workspaceId, task: task._id,
      message: `You were assigned "${task.title}"`
    });
  }
  await logActivity({
    workspace: workspaceId, actor: userId, action: 'task.created',
    entityType: 'task', entityId: task._id, details: task.title
  });
  return task;
}

export async function updateTask(taskId, workspaceId, userId, data) {
  const task = await Task.findOne({ _id: taskId, workspace: workspaceId });
  if (!task) throw notFound('Task not found');
  if (!task) throw notFound('Task not found');
  await getWorkspaceAccess(task.workspace, userId);
  if (data.assignee) await assertMember(task.workspace, data.assignee);
  const previousAssignee = task.assignee?.toString();
  Object.assign(task, data);
  await task.save();
  if (task.assignee && task.assignee.toString() !== previousAssignee) {
    await Notification.create({
      recipient: task.assignee, workspace: task.workspace, task: task._id,
      message: `You were assigned "${task.title}"`
    });
  }
  await logActivity({
    workspace: task.workspace, actor: userId, action: 'task.updated',
    entityType: 'task', entityId: task._id, details: task.title
  });
  return task;
}

async function assertMember(workspaceId, userId) {
  const member = await WorkspaceMember.exists({ workspace: workspaceId, user: userId });
  if (!member) throw badRequest('Assignee must be a member of this workspace');
}
