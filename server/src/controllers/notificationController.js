import Notification from '../models/Notification.js';
import { notFound } from '../utils/errors.js';

export async function index(req, res) {
  const notifications = await Notification.find({ recipient: req.user.id })
    .sort({ createdAt: -1 }).limit(50).populate('workspace', 'name').populate('task', 'title');
  return res.json({ success: true, data: { notifications } });
}

export async function markRead(req, res) {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.notificationId, recipient: req.user.id },
    { readAt: new Date() },
    { new: true }
  );
  if (!notification) throw notFound('Notification not found');
  return res.json({ success: true, data: { notification } });
}
