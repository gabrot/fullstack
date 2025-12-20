require('dotenv').config();

const PORT = process.env.PORT || 3001;
const MONGODB_URI =
  process.env.NODE_ENV === 'test'
    ? process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1/blogilista-test'
    : process.env.MONGODB_URI || 'mongodb://127.0.0.1/blogilista';

module.exports = { MONGODB_URI, PORT };
