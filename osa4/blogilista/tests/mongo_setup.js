const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let server;

const connect = async () => {
  if (process.env.NODE_ENV !== 'test') throw new Error('Tests require NODE_ENV=test');
  process.env.SECRET = 'test-secret';
  server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri());
};

const stop = async () => {
  await mongoose.disconnect();
  await server?.stop();
};

module.exports = { connect, stop };
