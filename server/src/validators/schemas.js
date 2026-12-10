import { z } from 'zod';

const optionalDate = z.union([
  z.iso.datetime().transform((value) => new Date(value)),
  z.null()
]).optional();

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  password: z.string().min(8).max(128)
});

export const loginSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(128)
});

export const workspaceSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional()
});

export const projectSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(['active', 'on-hold', 'completed']).optional(),
  dueDate: optionalDate
});

export const projectCreateSchema = projectSchema.extend({
  name: z.string().trim().min(2).max(120)
});

export const taskSchema = z.object({
  title: z.string().trim().min(2).max(200).optional(),
  description: z.string().trim().max(2000).optional(),
  status: z.enum(['todo', 'in-progress', 'done']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  dueDate: optionalDate,
  assignee: z.union([z.string().regex(/^[a-f\d]{24}$/i), z.null()]).optional()
});

export const taskCreateSchema = taskSchema.extend({
  title: z.string().trim().min(2).max(200)
});

export const commentSchema = z.object({
  body: z.string().trim().min(1).max(2000)
});

export const inviteSchema = z.object({
  email: z.email().max(254),
  role: z.enum(['admin', 'member']).default('member')
});
