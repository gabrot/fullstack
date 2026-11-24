const blogsRouter = require('express').Router();
const Blog = require('../models/blog');
const User = require('../models/user');
const middleware = require('../utils/middleware');

const validLikes = (likes) => Number.isInteger(likes) && likes >= 0;

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 });
  response.json(blogs);
});

blogsRouter.post('/', middleware.userExtractor, async (request, response) => {
  const body = request.body || {};
  const user = request.user;
  if (!user) {
    return response.status(401).json({ error: 'token missing or invalid' });
  }

  if (!body.title || !body.url) {
    return response.status(400).json({ error: 'title or url missing' });
  }

  const { likes = 0 } = body;
  if (!validLikes(likes)) return response.status(400).json({ error: 'invalid likes' });

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes,
    user: user._id,
  });

  const savedBlog = await blog.save();
  await User.updateOne({ _id: user._id }, { $push: { blogs: savedBlog._id } });
  await savedBlog.populate('user', { username: 1, name: 1 });
  response.status(201).json(savedBlog);
});

blogsRouter.delete('/:id', middleware.userExtractor, async (request, response) => {
  const user = request.user;
  if (!user) return response.status(401).json({ error: 'token missing or invalid' });
  const blog = await Blog.findById(request.params.id);
  if (!blog) {
    return response.status(404).end();
  }
  if (!blog.user?.equals(user._id)) {
    return response.status(403).json({ error: 'only the creator can delete a blog' });
  }
  await Blog.findByIdAndDelete(request.params.id);
  await User.findByIdAndUpdate(user._id, { $pull: { blogs: blog._id } });
  response.status(204).end();
});

blogsRouter.put('/:id', middleware.userExtractor, async (request, response) => {
  if (!request.user) return response.status(401).json({ error: 'token missing or invalid' });
  const blog = await Blog.findById(request.params.id);
  if (!blog) return response.status(404).end();

  const { title, author, url, likes } = request.body || {};
  const changes = { title, author, url };
  for (const [field, value] of Object.entries(changes)) {
    if (value === undefined || value === blog[field]) continue;
    if (!blog.user?.equals(request.user._id)) {
      return response.status(403).json({ error: 'only the creator can edit a blog' });
    }
    if (!value && field !== 'author')
      return response.status(400).json({ error: 'title or url missing' });
    blog[field] = value;
  }
  if (likes !== undefined) {
    if (!validLikes(likes)) return response.status(400).json({ error: 'invalid likes' });
    blog.likes = likes;
  }
  await blog.save();
  await blog.populate('user', { username: 1, name: 1 });
  response.json(blog);
});

module.exports = blogsRouter;
