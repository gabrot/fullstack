const assert = require('node:assert');
const { test, before, beforeEach, after, describe } = require('node:test');
const supertest = require('supertest');
const bcrypt = require('bcrypt');
const app = require('../app');
const User = require('../models/user');
const setup = require('./mongo_setup');

before(async () => {
  await setup.connect();
});

const api = supertest(app);

beforeEach(async () => {
  await User.deleteMany({});
  const passwordHash = await bcrypt.hash('sekret', 10);
  const user = new User({ username: 'root', passwordHash });
  await user.save();
});

describe('login', () => {
  test('succeeds with valid credentials', async () => {
    const result = await api
      .post('/api/login')
      .send({ username: 'root', password: 'sekret' })
      .expect(200)
      .expect('Content-Type', /application\/json/);
    assert.ok(result.body.token);
  });

  test('rejects missing credentials without a server error', async () => {
    await api.post('/api/login').send({ username: 'root' }).expect(401);
    await api.post('/api/login').expect(401);
  });

  test('fails with invalid credentials', async () => {
    await api.post('/api/login').send({ username: 'root', password: 'wrong' }).expect(401);
  });
});

after(async () => {
  await setup.stop();
});
