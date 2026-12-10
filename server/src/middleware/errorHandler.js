import { AppError } from '../utils/errors.js';

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error instanceof AppError
    ? error.statusCode
    : error.name === 'ValidationError' || error.name === 'CastError'
      ? 400
      : error.code === 11000
        ? 409
        : 500;
  const message = status === 500
    ? 'An unexpected error occurred'
    : error.code === 11000
      ? 'A record with the provided details already exists'
      : error.message;
  if (status === 500) {
    console.error(error);
  }
  return res.status(status).json({ success: false, error: { message } });
}
