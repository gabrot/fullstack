process.env.NODE_ENV = 'test';
const express = require('express');
const setup = require('./mongo_setup');
const Blog = require('../models/blog');
const User = require('../models/user');
const app = require('../app');

const start = async () => {
  await setup.connect();
  const server = express();
  server.post('/api/testing/reset', async (req, res) => {
    await Blog.deleteMany({});
    await User.deleteMany({});
    res.status(204).end();
  });
  server.use(app);
  const listener = server.listen(3303, '127.0.0.1');
  const stop = async () => {
    listener.close();
    await setup.stop();
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
};

start().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
