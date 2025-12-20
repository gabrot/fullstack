const mongoose = require('mongoose');

const connect = async () => {
  if (mongoose.connection.readyState === 1) return;

  // Ensure SECRET exists for JWT operations during tests
  process.env.SECRET = process.env.SECRET || 'test-secret';

  const uri = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/blogilista-test';

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
};

const stop = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  }
};

module.exports = { connect, stop };
