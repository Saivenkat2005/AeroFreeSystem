import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import Task from '../src/models/Task.js';
import WorkspaceMember from '../src/models/WorkspaceMember.js';
import Comment from '../src/models/Comment.js';
import Workspace from '../src/models/Workspace.js';

const mongoUri = process.env.MONGODB_TEST_URI;

if (mongoUri) {
  before(async () => {
    process.env.JWT_SECRET = 'devflow-test-secret-that-is-at-least-32-characters';
    await mongoose.connect(mongoUri);
    await mongoose.connection.dropDatabase();
  });

  after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  test('members collaborate on workspace projects with scoped task assignments', async () => {
    const owner = await request(app).post('/api/auth/register').send({
      name: 'Owner User', email: 'owner@example.test', password: 'a-secure-password'
    });
    const teammate = await request(app).post('/api/auth/register').send({
      name: 'Team Mate', email: 'mate@example.test', password: 'another-secure-password'
    });
    const outsider = await request(app).post('/api/auth/register').send({
      name: 'Outside User', email: 'outside@example.test', password: 'third-secure-password'
    });
    assert.equal(owner.status, 201);
    assert.equal(teammate.status, 201);
    assert.equal(outsider.status, 201);

    const ownerHeader = 'Bearer ' + owner.body.data.token;
    const memberHeader = 'Bearer ' + teammate.body.data.token;
    const outsiderHeader = 'Bearer ' + outsider.body.data.token;
    const workspaceResponse = await request(app).post('/api/workspaces')
      .set('Authorization', ownerHeader).send({ name: 'Launch team' });
    assert.equal(workspaceResponse.status, 201);
    const workspaceId = workspaceResponse.body.data.workspace._id;
    const workspaceList = await request(app).get('/api/workspaces').set('Authorization', ownerHeader);
    assert.equal(workspaceList.body.data.workspaces[0].role, 'owner');

    const invite = await request(app).post(`/api/workspaces/${workspaceId}/members`)
      .set('Authorization', ownerHeader)
      .send({ email: 'mate@example.test', role: 'member' });
    assert.equal(invite.status, 201);
    assert.equal(invite.body.data.member.role, 'member');
    assert.equal(await WorkspaceMember.countDocuments({ workspace: workspaceId }), 2);
    const memberWorkspaceList = await request(app).get('/api/workspaces').set('Authorization', memberHeader);
    assert.equal(memberWorkspaceList.body.data.workspaces[0].role, 'member');

    const projectResponse = await request(app).post(`/api/workspaces/${workspaceId}/projects`)
      .set('Authorization', ownerHeader)
      .send({ name: 'Website launch', description: 'Public product launch' });
    assert.equal(projectResponse.status, 201);
    const projectId = projectResponse.body.data.project._id;

    const taskResponse = await request(app).post(`/api/workspaces/${workspaceId}/tasks`)
      .set('Authorization', ownerHeader)
      .send({ title: 'Review landing page', project: projectId, assignee: teammate.body.data.user.id, priority: 'high' });
    assert.equal(taskResponse.status, 201);
    const taskId = taskResponse.body.data.task._id;
    const storedTask = await Task.findById(taskId).populate('workspace project assignee');
    assert.equal(storedTask.workspace._id.toString(), workspaceId);
    assert.equal(storedTask.project._id.toString(), projectId);
    assert.equal(storedTask.assignee.email, 'mate@example.test');
    const filteredTasks = await request(app)
      .get(`/api/workspaces/${workspaceId}/tasks?project=${projectId}&search=Review&page=1&limit=1`)
      .set('Authorization', memberHeader);
    assert.equal(filteredTasks.body.data.pagination.total, 1);
    const invalidFilter = await request(app).get(`/api/workspaces/${workspaceId}/tasks?assignee=invalid`)
      .set('Authorization', memberHeader);
    assert.equal(invalidFilter.status, 400);
    const initialProgress = await request(app).get(`/api/workspaces/${workspaceId}/projects`)
      .set('Authorization', memberHeader);
    assert.equal(initialProgress.body.data.projects[0].taskCount, 1);
    assert.equal(initialProgress.body.data.projects[0].progress, 0);

    const notifications = await request(app).get('/api/notifications').set('Authorization', memberHeader);
    assert.equal(notifications.status, 200);
    assert.match(notifications.body.data.notifications[0].message, /Review landing page/);

    const comments = await request(app).post(`/api/tasks/${taskId}/comments`)
      .set('Authorization', ownerHeader).send({ body: 'Please check the mobile layout too.' });
    assert.equal(comments.status, 201);
    const commentList = await request(app).get(`/api/tasks/${taskId}/comments`).set('Authorization', ownerHeader);
    assert.equal(commentList.body.data.comments[0].author.name, 'Owner User');

    const completeTask = await request(app).patch(`/api/workspaces/${workspaceId}/tasks/${taskId}`)
      .set('Authorization', memberHeader).send({ status: 'done' });
    assert.equal(completeTask.status, 200);
    const completedProgress = await request(app).get(`/api/workspaces/${workspaceId}/projects`)
      .set('Authorization', memberHeader);
    assert.equal(completedProgress.body.data.projects[0].progress, 100);
    const analytics = await request(app).get(`/api/workspaces/${workspaceId}/analytics`)
      .set('Authorization', memberHeader);
    assert.equal(analytics.body.data.teamProductivity[0].name, 'Team Mate');
    assert.equal(analytics.body.data.teamProductivity[0].completed, 1);

    const forbiddenEdit = await request(app).patch(`/api/workspaces/${workspaceId}/projects/${projectId}`)
      .set('Authorization', memberHeader).send({ status: 'completed' });
    assert.equal(forbiddenEdit.status, 403);
    const forbiddenWorkspace = await request(app).get(`/api/workspaces/${workspaceId}`)
      .set('Authorization', outsiderHeader);
    assert.equal(forbiddenWorkspace.status, 403);

    const invalidAssignee = await request(app).post(`/api/workspaces/${workspaceId}/tasks`)
      .set('Authorization', ownerHeader)
      .send({ title: 'Restricted assignment', project: projectId, assignee: outsider.body.data.user.id });
    assert.equal(invalidAssignee.status, 400);

    const projectUpdate = await request(app).patch(`/api/workspaces/${workspaceId}/projects/${projectId}`)
      .set('Authorization', ownerHeader).send({ name: 'Launch project' });
    assert.equal(projectUpdate.status, 200);
    const projectDelete = await request(app).delete(`/api/workspaces/${workspaceId}/projects/${projectId}`)
      .set('Authorization', ownerHeader);
    assert.equal(projectDelete.status, 200);
    assert.equal(await Task.countDocuments({ _id: taskId }), 0);
    assert.equal(await Comment.countDocuments({ task: taskId }), 0);

    const workspaceDelete = await request(app).delete(`/api/workspaces/${workspaceId}`)
      .set('Authorization', ownerHeader);
    assert.equal(workspaceDelete.status, 200);
    assert.equal(await WorkspaceMember.countDocuments({ workspace: workspaceId }), 0);
    assert.equal(await Workspace.countDocuments({ _id: workspaceId }), 0);
  });
} else {
  test('members collaborate on workspace projects with scoped task assignments', { skip: 'Set MONGODB_TEST_URI to run database integration tests' }, () => {});
}
