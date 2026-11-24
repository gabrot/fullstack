const assert = require('node:assert');
const { test, before, beforeEach, after, describe } = require('node:test');
const supertest = require('supertest');
const app = require('../app');
const User = require('../models/user');
const helper = require('./test_helper');
const setup = require('./mongo_setup');

before(async () => {
  await setup.connect();
});

const api = supertest(app);

beforeEach(async () => {
  await User.deleteMany({});
  // Ensure unique username indexes are created before tests
  await User.init();

  const user = new User({ username: 'root', passwordHash: 'sekret' });
  await user.save();
});

describe('user creation', () => {
  test('succeeds with a fresh username', async () => {
    const usersAtStart = await helper.usersInDb();

    const newUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      password: 'salainen',
    };

    await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/);

    const usersAtEnd = await helper.usersInDb();
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1);

    const usernames = usersAtEnd.map((u) => u.username);
    assert(usernames.includes(newUser.username));
  });

  test('creation fails with proper statuscode and message if username already taken', async () => {
    const usersAtStart = await helper.usersInDb();

    const newUser = {
      username: 'root',
      name: 'Superuser',
      password: 'salainen',
    };

    const result = await api.post('/api/users').send(newUser).expect(400);

    const usersAtEnd = await helper.usersInDb();
    assert(result.body.error.includes('expected `username` to be unique'));
    assert.strictEqual(usersAtEnd.length, usersAtStart.length);
  });

  test('rejects missing, short or non-text credentials', async () => {
    for (const body of [
      { username: 'ab', password: 'valid' },
      { password: 'valid' },
      { username: 'valid' },
      { username: 123, password: 'valid' },
      { username: 'valid', password: 123 },
    ]) {
      const result = await api.post('/api/users').send(body).expect(400);
      assert.ok(result.body.error);
    }
    assert.strictEqual(await User.countDocuments({}), 1);
  });

  test('creation fails if password too short', async () => {
    const newUser = { username: 'validuser', password: '12' };
    const res = await api.post('/api/users').send(newUser).expect(400);
    assert(res.body.error.includes('password must be at least'));
  });
});

after(async () => {
  await setup.stop();
});
