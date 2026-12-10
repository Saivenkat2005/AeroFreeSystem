import { AppError } from './errors.js';

export function validate(schema, input) {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new AppError('Request validation failed', 400);
  }
  return result.data;
}
