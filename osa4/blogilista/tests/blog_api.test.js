const assert = require('node:assert');
const { test, before, beforeEach, after, describe } = require('node:test');
const mongoose = require('mongoose');
const supertest = require('supertest');
const app = require('../app');
const Blog = require('../models/blog');
const User = require('../models/user');
const helper = require('./test_helper');
const setup = require('./mongo_setup');

before(async () => {
  await setup.connect();
});

const api = supertest(app);

beforeEach(async () => {
  await Blog.deleteMany({});
  await User.deleteMany({});

  // create a user
  const user = new User({ username: 'testuser', name: 'Test User', passwordHash: 'notused' });
  await user.save();

  const blogObjects = helper.initialBlogs.map((b) => new Blog({ ...b, user: user._id }));
  const promiseArray = blogObjects.map((b) => b.save());
  await Promise.all(promiseArray);
});

describe('when there are some blogs', () => {
  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/);
  });

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs');
    assert.strictEqual(response.body.length, helper.initialBlogs.length);
  });

  test('unique identifier is named id', async () => {
    const response = await api.get('/api/blogs');
    assert.ok(response.body[0].id);
  });
});

describe('addition of a new blog', () => {
  test('succeeds with valid data and token', async () => {
    // create user and login to get token
    await api.post('/api/users').send({ username: 'creator', name: 'Creator', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'creator', password: 'secret' });
    const token = login.body.token;

    const newBlog = {
      title: 'New Blog',
      author: 'New Author',
      url: 'http://new.example',
    };

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/);

    const blogsAtEnd = await helper.blogsInDb();
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1);
    const titles = blogsAtEnd.map((b) => b.title);
    assert(titles.includes('New Blog'));
  });

  test('defaults likes to 0 if missing', async () => {
    await api
      .post('/api/users')
      .send({ username: 'creator2', name: 'Creator', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'creator2', password: 'secret' });
    const token = login.body.token;

    const newBlog = {
      title: 'No likes',
      author: 'Author',
      url: 'http://nolikes',
    };

    const res = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201);

    assert.strictEqual(res.body.likes, 0);
  });

  test('fails with status 400 if title is missing', async () => {
    await api
      .post('/api/users')
      .send({ username: 'creator3', name: 'Creator', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'creator3', password: 'secret' });
    const token = login.body.token;

    const newBlog = { author: 'No title', url: 'http://notitle' };

    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send(newBlog).expect(400);
  });

  test('fails with status 401 if token missing', async () => {
    const newBlog = { title: 'Fail blog', author: 'X', url: 'http://x' };

    await api.post('/api/blogs').send(newBlog).expect(401);
  });
});

describe('deletion of a blog', () => {
  test('succeeds with status 204 if user is creator', async () => {
    // create user and a blog by that user
    await api.post('/api/users').send({ username: 'deleter', name: 'Deleter', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'deleter', password: 'secret' });
    const token = login.body.token;

    const newBlog = { title: 'ToDelete', author: 'X', url: 'http://del' };
    const created = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog);

    await api
      .delete(`/api/blogs/${created.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);

    const blogsAtEnd = await helper.blogsInDb();
    const titles = blogsAtEnd.map((b) => b.title);
    assert(!titles.includes('ToDelete'));
  });

  test('updating likes works', async () => {
    const blogsAtStart = await helper.blogsInDb();
    const blogToUpdate = blogsAtStart[0];

    const updated = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: blogToUpdate.likes + 5 })
      .expect(200);
    assert.strictEqual(updated.body.likes, blogToUpdate.likes + 5);
  });
});

after(async () => {
  await setup.stop();
});
