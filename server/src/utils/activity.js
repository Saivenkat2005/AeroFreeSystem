import ActivityLog from '../models/ActivityLog.js';

export function logActivity({ workspace, actor, action, entityType, entityId, details }) {
  return ActivityLog.create({ workspace, actor, action, entityType, entityId, details });
}
