import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { createToken } from '../middleware/auth.js';
import { validate } from '../utils/validate.js';
import { loginSchema, registerSchema } from '../validators/schemas.js';
import { AppError } from '../utils/errors.js';

export async function register(req, res) {
  const data = validate(registerSchema, req.body);
  const passwordHash = await bcrypt.hash(data.password, 12);
  try {
    const user = await User.create({ name: data.name, email: data.email.toLowerCase(), passwordHash });
    const token = createToken(user._id);
    return res.status(201).json({
      success: true,
      data: { token, user: { id: user._id, name: user.name, email: user.email } }
    });
  } catch (error) {
    if (error.code === 11000) throw new AppError('An account with this email already exists', 409);
    throw error;
  }
}

export async function login(req, res) {
  const data = validate(loginSchema, req.body);
  const user = await User.findOne({ email: data.email.toLowerCase() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw new AppError('Email or password is incorrect', 401);
  }
  const token = createToken(user._id);
  return res.json({
    success: true,
    data: { token, user: { id: user._id, name: user.name, email: user.email } }
  });
}

export async function currentUser(req, res) {
  const user = await User.findById(req.user.id);
  return res.json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email } } });
}
