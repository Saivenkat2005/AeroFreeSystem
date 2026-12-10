import Workspace from '../models/Workspace.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';
import ActivityLog from '../models/ActivityLog.js';
import { getWorkspaceAccess, listWorkspaces, createWorkspace, inviteMember, listMembers, removeMember, requireWorkspaceAdmin } from '../services/workspaceService.js';
import { validate } from '../utils/validate.js';
import { inviteSchema, workspaceSchema } from '../validators/schemas.js';
import { logActivity } from '../utils/activity.js';

export async function index(req, res) {
  const workspaces = await listWorkspaces(req.user.id);
  return res.json({ success: true, data: { workspaces } });
}

export async function create(req, res) {
  const workspace = await createWorkspace(req.user.id, validate(workspaceSchema, req.body));
  return res.status(201).json({ success: true, data: { workspace: { ...workspace.toObject(), role: 'owner' } } });
}

export async function show(req, res) {
  const { workspace, membership } = await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  return res.json({ success: true, data: { workspace: { ...workspace.toObject(), role: membership.role } } });
}

export async function update(req, res) {
  const data = validate(workspaceSchema.partial(), req.body);
  const { workspace } = await requireWorkspaceAdmin(req.params.workspaceId, req.user.id);
  Object.assign(workspace, data);
  await workspace.save();
  return res.json({ success: true, data: { workspace } });
}

export async function members(req, res) {
  const members = await listMembers(req.params.workspaceId, req.user.id);
  return res.json({ success: true, data: { members } });
}

export async function invite(req, res) {
  const member = await inviteMember(req.params.workspaceId, req.user.id, validate(inviteSchema, req.body));
  return res.status(201).json({ success: true, data: { member } });
}

export async function remove(req, res) {
  await removeMember(req.params.workspaceId, req.user.id, req.params.userId);
  return res.json({ success: true, data: { removed: true } });
}

export async function analytics(req, res) {
  const { workspace } = await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const [projectCount, tasks] = await Promise.all([
    Project.countDocuments({ workspace: workspace._id }),
    Task.find({ workspace: workspace._id }).select('status dueDate assignee').populate('assignee', 'name')
  ]);
  const now = new Date();
  const counts = {
    total: tasks.length,
    done: tasks.filter((task) => task.status === 'done').length,
    pending: tasks.filter((task) => task.status !== 'done').length,
    overdue: tasks.filter((task) => task.status !== 'done' && task.dueDate && task.dueDate < now).length,
    projects: projectCount
  };
  const teamProductivity = [...tasks.reduce((map, task) => {
    if (task.assignee) {
      const key = task.assignee._id.toString();
      const row = map.get(key) ?? { user: key, name: task.assignee.name, total: 0, completed: 0 };
      row.total += 1;
      if (task.status === 'done') row.completed += 1;
      map.set(key, row);
    }
    return map;
  }, new Map()).values()];
  return res.json({ success: true, data: { counts, teamProductivity } });
}

export async function activity(req, res) {
  const { workspace } = await getWorkspaceAccess(req.params.workspaceId, req.user.id);
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const items = await ActivityLog.find({ workspace: workspace._id })
    .sort({ createdAt: -1 }).limit(limit).populate('actor', 'name');
  return res.json({ success: true, data: { activity: items } });
}

export async function deleteWorkspace(req, res) {
  const { workspace } = await requireWorkspaceAdmin(req.params.workspaceId, req.user.id);
  if (workspace.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, error: { message: 'Only the owner can delete a workspace' } });
  }
  const tasks = await Task.find({ workspace: workspace._id }).select('_id');
  const taskIds = tasks.map(({ _id }) => _id);
  await Promise.all([
    workspace.deleteOne(),
    WorkspaceMember.deleteMany({ workspace: workspace._id }),
    Project.deleteMany({ workspace: workspace._id }),
    Task.deleteMany({ workspace: workspace._id }),
    Comment.deleteMany({ task: { $in: taskIds } }),
    Notification.deleteMany({ workspace: workspace._id }),
    ActivityLog.deleteMany({ workspace: workspace._id })
  ]);
  return res.json({ success: true, data: { deleted: true } });
}
