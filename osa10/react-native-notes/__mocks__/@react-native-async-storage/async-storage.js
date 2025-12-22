let store = {};

module.exports = {
  setItem: jest.fn(async (key, value) => {
    store[key] = value;
    return Promise.resolve(null);
  }),
  getItem: jest.fn(async (key) => Promise.resolve(store[key] || null)),
  removeItem: jest.fn(async (key) => {
    delete store[key];
    return Promise.resolve(null);
  }),
  clear: jest.fn(async () => {
    store = {};
    return Promise.resolve(null);
  }),
  __INTERNAL__getStore: () => store,
};
