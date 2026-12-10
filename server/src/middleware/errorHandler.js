import { AppError } from '../utils/errors.js';

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error instanceof AppError ? error.statusCode : error.name === 'ValidationError' ? 400 : 500;
  const message = status === 500 ? 'An unexpected error occurred' : error.message;
  if (status === 500) {
    console.error(error);
  }
  return res.status(status).json({ success: false, error: { message } });
}
