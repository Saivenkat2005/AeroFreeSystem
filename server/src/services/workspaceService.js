import Workspace from '../models/Workspace.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import User from '../models/User.js';
import { forbidden, notFound } from '../utils/errors.js';
import { logActivity } from '../utils/activity.js';

export async function getWorkspaceAccess(workspaceId, userId) {
  const [workspace, membership] = await Promise.all([
    Workspace.findById(workspaceId),
    WorkspaceMember.findOne({ workspace: workspaceId, user: userId })
  ]);
  if (!workspace) throw notFound('Workspace not found');
  if (!membership) throw forbidden();
  return { workspace, membership };
}

export async function requireWorkspaceAdmin(workspaceId, userId) {
  const access = await getWorkspaceAccess(workspaceId, userId);
  if (!['owner', 'admin'].includes(access.membership.role)) throw forbidden();
  return access;
}

export async function listWorkspaces(userId) {
  const memberships = await WorkspaceMember.find({ user: userId }).select('workspace');
  return Workspace.find({ _id: { $in: memberships.map(({ workspace }) => workspace) } }).sort({ createdAt: -1 });
}

export async function createWorkspace(userId, data) {
  const workspace = await Workspace.create({ ...data, owner: userId });
  await WorkspaceMember.create({ workspace: workspace._id, user: userId, role: 'owner' });
  await logActivity({
    workspace: workspace._id, actor: userId, action: 'workspace.created',
    entityType: 'workspace', entityId: workspace._id, details: workspace.name
  });
  return workspace;
}

export async function inviteMember(workspaceId, actorId, { email, role }) {
  await requireWorkspaceAdmin(workspaceId, actorId);
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) throw notFound('No account exists for that email address');
  const existing = await WorkspaceMember.findOne({ workspace: workspaceId, user: user._id });
  if (existing) throw forbidden('This person is already a workspace member');
  const member = await WorkspaceMember.create({ workspace: workspaceId, user: user._id, role });
  return { ...member.toObject(), user: { _id: user._id, name: user.name, email: user.email } };
}

export async function listMembers(workspaceId, userId) {
  await getWorkspaceAccess(workspaceId, userId);
  return WorkspaceMember.find({ workspace: workspaceId })
    .populate('user', 'name email')
    .sort({ createdAt: 1 });
}

export async function removeMember(workspaceId, actorId, memberId) {
  const { workspace, membership } = await requireWorkspaceAdmin(workspaceId, actorId);
  const target = await WorkspaceMember.findOne({ workspace: workspaceId, user: memberId });
  if (!target) throw notFound('Workspace member not found');
  if (target.role === 'owner') throw forbidden('The workspace owner cannot be removed');
  if (membership.user.toString() === target.user.toString()) throw forbidden('You cannot remove yourself');
  await target.deleteOne();
  return workspace;
}
