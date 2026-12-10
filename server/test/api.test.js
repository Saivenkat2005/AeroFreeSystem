import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('health endpoint reports API status without a database connection', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { success: true, data: { status: 'ok' } });
});

test('protected workspace routes reject requests without a token', async () => {
  const response = await request(app).get('/api/workspaces');

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test('registration rejects invalid input before attempting database access', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({ name: 'A', email: 'not-an-email', password: 'short' });

  assert.equal(response.status, 400);
  assert.equal(response.body.error.message, 'Request validation failed');
});

test('authentication attempts are rate-limited with the API response format', async () => {
  const responses = [];
  for (let attempt = 0; attempt < 11; attempt += 1) {
    responses.push(await request(app).post('/api/auth/login').send({ email: 'invalid', password: 'bad' }));
  }

  const limited = responses.find((response) => response.status === 429);
  assert.ok(limited);
  assert.equal(limited.body.success, false);
  assert.equal(limited.body.error.message, 'Too many authentication attempts, try again later');
});

test('unknown routes return the consistent error response', async () => {
  const response = await request(app).get('/api/not-a-route');

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.message, 'Route not found');
});
