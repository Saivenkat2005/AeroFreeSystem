import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { getWorkspaceAccess, requireWorkspaceAdmin } from '../services/workspaceService.js';
import { validate } from '../utils/validate.js';
import { projectCreateSchema, projectSchema } from '../validators/schemas.js';
import { notFound } from '../utils/errors.js';
import { logActivity } from '../utils/activity.js';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';
import ActivityLog from '../models/ActivityLog.js';

export async function index(req, res) {
  await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const [projects, taskStats] = await Promise.all([
    Project.find({ workspace: req.params.workspaceId }).sort({ updatedAt: -1 }),
    Task.aggregate([
      { $match: { workspace: new mongoose.Types.ObjectId(req.params.workspaceId) } },
      { $group: { _id: '$project', total: { $sum: 1 }, completed: { $sum: { $cond: [{ $eq: ['$status', 'done'] }, 1, 0] } } } }
    ])
  ]);
  const statsByProject = new Map(taskStats.map((stats) => [stats._id.toString(), stats]));
  const withProgress = projects.map((project) => {
    const stats = statsByProject.get(project._id.toString()) || { total: 0, completed: 0 };
    return {
      ...project.toObject(),
      taskCount: stats.total,
      completedTaskCount: stats.completed,
      progress: stats.total ? Math.round((stats.completed / stats.total) * 100) : 0
    };
  });
  return res.json({ success: true, data: { projects: withProgress } });
}

export async function create(req, res) {
  const data = validate(projectCreateSchema, req.body);
  await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const project = await Project.create({ ...data, workspace: req.params.workspaceId, createdBy: req.user.id });
  await logActivity({
    workspace: project.workspace, actor: req.user.id, action: 'project.created',
    entityType: 'project', entityId: project._id, details: project.name
  });
  return res.status(201).json({ success: true, data: { project } });
}

export async function update(req, res) {
  const data = validate(projectSchema, req.body);
  const project = await Project.findOne({ _id: req.params.projectId, workspace: req.params.workspaceId });
  if (!project) throw notFound('Project not found');
  await requireWorkspaceAdmin(project.workspace, req.user.id);
  Object.assign(project, data);
  await project.save();
  await logActivity({
    workspace: project.workspace, actor: req.user.id, action: 'project.updated',
    entityType: 'project', entityId: project._id, details: project.name
  });
  return res.json({ success: true, data: { project } });
}

export async function remove(req, res) {
  const project = await Project.findOne({ _id: req.params.projectId, workspace: req.params.workspaceId });
  if (!project) throw notFound('Project not found');
  await requireWorkspaceAdmin(project.workspace, req.user.id);
  const tasks = await Task.find({ project: project._id }).select('_id');
  const taskIds = tasks.map(({ _id }) => _id);
  await Promise.all([
    project.deleteOne(),
    Task.deleteMany({ project: project._id }),
    Comment.deleteMany({ task: { $in: taskIds } }),
    Notification.deleteMany({ task: { $in: taskIds } }),
    ActivityLog.deleteMany({ entityId: { $in: [project._id, ...taskIds] } })
  ]);
  return res.json({ success: true, data: { deleted: true } });
}
