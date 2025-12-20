const Blog = require('../models/blog');
const User = require('../models/user');

const initialBlogs = [
  {
    title: 'First',
    author: 'Author1',
    url: 'http://first.example',
    likes: 1,
  },
  {
    title: 'Second',
    author: 'Author2',
    url: 'http://second.example',
    likes: 2,
  },
];

const initialUsers = [
  {
    username: 'root',
    name: 'Root User',
  },
];

const blogsInDb = async () => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 });
  return blogs.map((b) => b.toJSON());
};

const usersInDb = async () => {
  const users = await User.find({});
  return users.map((u) => u.toJSON());
};

module.exports = { initialBlogs, blogsInDb, initialUsers, usersInDb };
