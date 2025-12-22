const router = require('express').Router()
const { Blog } = require('../models/blog')

// GET /api/blogs
router.get('/', async (req, res) => {
  const blogs = await Blog.findAll()
  res.json(blogs)
})

// POST /api/blogs
router.post('/', async (req, res) => {
  try {
    const blog = await Blog.create(req.body)
    res.status(201).json(blog)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router
