const router = require('express').Router()
const { Blog } = require('../models/blog')

// GET /api/blogs
router.get('/', async (req, res) => {
  const blogs = await Blog.findAll()
  res.json(blogs)
})

// POST /api/blogs (protected)
const auth = require('../middleware/auth')
router.post('/', auth, async (req, res) => {
  try {
    const data = { ...req.body, userId: req.user.id }
    const blog = await Blog.create(data)
    res.status(201).json(blog)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router
