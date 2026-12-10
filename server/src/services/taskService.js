import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Project from '../models/Project.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import Notification from '../models/Notification.js';
import { getWorkspaceAccess } from './workspaceService.js';
import { badRequest, notFound } from '../utils/errors.js';
import { logActivity } from '../utils/activity.js';

export async function createTask(workspaceId, userId, projectId, data) {
  const { workspace } = await getWorkspaceAccess(workspaceId, userId);
  const project = await Project.findOne({
    _id: new mongoose.Types.ObjectId(projectId),
    workspace: workspace._id
  });
  if (!project) throw notFound('Project not found');
  if (data.assignee) await assertMember(workspace._id, new mongoose.Types.ObjectId(data.assignee));
  const task = await Task.create({
    ...data, project: project._id, workspace: workspace._id, createdBy: userId
  });
  if (task.assignee) {
    await Notification.create({
      recipient: task.assignee, workspace: workspace._id, task: task._id,
      message: `You were assigned "${task.title}"`
    });
  }
  await logActivity({
    workspace: workspace._id, actor: userId, action: 'task.created',
    entityType: 'task', entityId: task._id, details: task.title
  });
  return task;
}

export async function updateTask(taskId, workspaceId, userId, data) {
  if (!mongoose.isValidObjectId(taskId)) throw badRequest('Invalid task id');
  const { workspace } = await getWorkspaceAccess(workspaceId, userId);
  const task = await Task.findOne({
    _id: new mongoose.Types.ObjectId(taskId),
    workspace: workspace._id
  });
  if (!task) throw notFound('Task not found');
  if (data.assignee) await assertMember(task.workspace, new mongoose.Types.ObjectId(data.assignee));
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
