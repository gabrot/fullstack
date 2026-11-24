const assert = require('node:assert');
const { test, before, beforeEach, after, describe } = require('node:test');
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
    for (const blog of response.body) {
      assert.ok(blog.id);
      assert.strictEqual(blog._id, undefined);
    }
  });
});

describe('addition of a new blog', () => {
  test('concurrent posts both appear in the list of blogs by the creator', async () => {
    const credentials = { username: 'writer', password: 'secret' };
    await api.post('/api/users').send(credentials).expect(201);
    const login = await api.post('/api/login').send(credentials).expect(200);
    const titles = ['First', 'Second'];
    await Promise.all(
      titles.map((title) =>
        api
          .post('/api/blogs')
          .set('Authorization', 'Bearer ' + login.body.token)
          .send({ title, url: 'https://example.com' })
          .expect(201)
      )
    );
    const users = await api.get('/api/users').expect(200);
    const writer = users.body.find((user) => user.username === credentials.username);
    assert.deepStrictEqual(writer.blogs.map((blog) => blog.title).sort(), titles);
  });

  test('succeeds with valid data and token', async () => {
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

  test('fails with status 400 if title or url is missing', async () => {
    await api
      .post('/api/users')
      .send({ username: 'creator3', name: 'Creator', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'creator3', password: 'secret' });
    const token = login.body.token;

    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + token)
      .send({ title: 'No URL' })
      .expect(400);
    const newBlog = { author: 'No title', url: 'http://notitle' };

    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send(newBlog).expect(400);
  });

  test('rejects negative likes on creation', async () => {
    const credentials = { username: 'writer', password: 'secret' };
    await api.post('/api/users').send(credentials).expect(201);
    const login = await api.post('/api/login').send(credentials).expect(200);
    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + login.body.token)
      .send({ title: 'Invalid likes', url: 'https://example.com', likes: -1 })
      .expect(400);
    assert.strictEqual(await Blog.countDocuments({}), helper.initialBlogs.length);
  });

  test('fails with status 401 if token missing', async () => {
    const newBlog = { title: 'Fail blog', author: 'X', url: 'http://x' };

    await api.post('/api/blogs').send(newBlog).expect(401);
  });
});

describe('deletion of a blog', () => {
  test('requires login even for a missing blog', async () => {
    const id = '000000000000000000000000';
    await api.delete('/api/blogs/' + id).expect(401);
  });

  test('succeeds with status 204 if user is creator', async () => {
    await api.post('/api/users').send({ username: 'deleter', name: 'Deleter', password: 'secret' });
    const login = await api.post('/api/login').send({ username: 'deleter', password: 'secret' });
    const token = login.body.token;

    const newBlog = { title: 'ToDelete', author: 'X', url: 'http://del' };
    const created = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog);

    const edited = await api
      .put('/api/blogs/' + created.body.id)
      .set('Authorization', 'Bearer ' + token)
      .send({ title: 'Edited' })
      .expect(200);
    assert.strictEqual(edited.body.title, 'Edited');
    await api
      .delete(`/api/blogs/${created.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);

    const blogsAtEnd = await helper.blogsInDb();
    const titles = blogsAtEnd.map((b) => b.title);
    assert(!titles.includes('Edited'));
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length);
  });
});

describe('another user', () => {
  test('can like a blog but cannot change its title or delete it', async () => {
    await api.post('/api/users').send({ username: 'reader', password: 'secret' }).expect(201);
    const login = await api.post('/api/login').send({ username: 'reader', password: 'secret' });
    const authorization = 'Bearer ' + login.body.token;
    const [blog] = await helper.blogsInDb();
    const url = '/api/blogs/' + blog.id;
    await api.put(url).send({ likes: 3 }).expect(401);
    await api.delete(url).expect(401);
    await api.put(url).set('Authorization', authorization).send({ title: 'Changed' }).expect(403);
    await api.delete(url).set('Authorization', authorization).expect(403);
    const updated = await api
      .put(url)
      .set('Authorization', authorization)
      .send({ likes: blog.likes + 1 })
      .expect(200);
    const saved = await Blog.findById(blog.id);
    assert.strictEqual(saved.likes, blog.likes + 1);
    assert.strictEqual(updated.body.likes, saved.likes);
    assert.strictEqual(updated.body.title, blog.title);
    assert.strictEqual(updated.body.user.username, 'testuser');
    await api.put(url).set('Authorization', authorization).send({ likes: -1 }).expect(400);
    assert.strictEqual((await Blog.findById(blog.id)).likes, saved.likes);
  });
});

after(async () => {
  await setup.stop();
});
