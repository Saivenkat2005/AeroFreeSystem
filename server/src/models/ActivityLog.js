import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema(
  {
    workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true, maxlength: 100 },
    entityType: { type: String, required: true, enum: ['workspace', 'project', 'task', 'comment'] },
    entityId: { type: mongoose.Schema.Types.ObjectId, required: true },
    details: { type: String, maxlength: 300, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('ActivityLog', activityLogSchema);
