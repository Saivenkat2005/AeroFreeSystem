import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Comment from '../models/Comment.js';
import Project from '../models/Project.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import Notification from '../models/Notification.js';
import { createTask, updateTask } from '../services/taskService.js';
import { getWorkspaceAccess } from '../services/workspaceService.js';
import { validate } from '../utils/validate.js';
import { commentSchema, taskCreateSchema, taskSchema } from '../validators/schemas.js';
import { badRequest, notFound } from '../utils/errors.js';
import { logActivity } from '../utils/activity.js';

export async function index(req, res) {
  const { workspace } = await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const query = { workspace: workspace._id };
  if (req.query.project !== undefined) query.project = objectIdFilter(req.query.project, 'project');
  if (req.query.status !== undefined) {
    if (!['todo', 'in-progress', 'done'].includes(req.query.status)) throw badRequest('Invalid task status');
    query.status = req.query.status;
  }
  if (req.query.assignee !== undefined) query.assignee = objectIdFilter(req.query.assignee, 'assignee');
  if (req.query.search !== undefined) {
    if (typeof req.query.search !== 'string') throw badRequest('Invalid search query');
    query.title = { $regex: escapeRegex(req.query.search.slice(0, 100)), $options: 'i' };
  }
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 50, 1), 100);
  const [tasks, total] = await Promise.all([
    Task.find(query).sort({ dueDate: 1, createdAt: -1 }).skip((page - 1) * limit).limit(limit)
      .populate('assignee', 'name email').populate('project', 'name'),
    Task.countDocuments(query)
  ]);
  return res.json({ success: true, data: { tasks, pagination: { page, limit, total } } });
}

export async function create(req, res) {
  const data = validate(taskCreateSchema, req.body);
  if (typeof req.body.project !== 'string' || !/^[a-f\d]{24}$/i.test(req.body.project)) {
    throw badRequest('A valid project id is required');
  }
  const task = await createTask(req.params.workspaceId, req.user.id, req.body.project, data);
  return res.status(201).json({ success: true, data: { task } });
}

export async function update(req, res) {
  const data = validate(taskSchema, req.body);
  const task = await updateTask(req.params.taskId, req.params.workspaceId, req.user.id, data);
  if (!task) throw notFound('Task not found');
  return res.json({ success: true, data: { task } });
}

export async function remove(req, res) {
  const task = await Task.findById(req.params.taskId);
  if (!task || task.workspace.toString() !== req.params.workspaceId) throw notFound('Task not found');
  await getWorkspaceAccess(task.workspace, req.user.id);
  await task.deleteOne();
  await Promise.all([
    Comment.deleteMany({ task: task._id }),
    Notification.deleteMany({ task: task._id })
  ]);
  return res.json({ success: true, data: { deleted: true } });
}

export async function comments(req, res) {
  const task = await accessibleTask(req.params.taskId, req.user.id);
  const comments = await Comment.find({ task: task._id }).sort({ createdAt: 1 }).populate('author', 'name');
  return res.json({ success: true, data: { comments } });
}

export async function addComment(req, res) {
  const data = validate(commentSchema, req.body);
  const task = await accessibleTask(req.params.taskId, req.user.id);
  const comment = await Comment.create({ task: task._id, author: req.user.id, body: data.body });
  await logActivity({
    workspace: task.workspace, actor: req.user.id, action: 'task.comment_added',
    entityType: 'comment', entityId: comment._id, details: task.title
  });
  if (task.assignee && task.assignee.toString() !== req.user.id) {
    await Notification.create({
      recipient: task.assignee, workspace: task.workspace, task: task._id,
      message: `New comment on "${task.title}"`
    });
  }
  return res.status(201).json({ success: true, data: { comment } });
}

export async function projectOptions(req, res) {
  await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const projects = await Project.find({ workspace: req.params.workspaceId, status: { $ne: 'completed' } }).select('name');
  const members = await WorkspaceMember.find({ workspace: req.params.workspaceId })
    .populate('user', 'name email').select('user role');
  return res.json({ success: true, data: { projects, members } });
}

async function accessibleTask(taskId, userId) {
  const task = await Task.findById(taskId);
  if (!task) throw notFound('Task not found');
  await getWorkspaceAccess(task.workspace, userId);
  return task;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function objectIdFilter(value, field) {
  if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) {
    throw badRequest(`Invalid ${field} id`);
  }
  return new mongoose.Types.ObjectId(value);
}
