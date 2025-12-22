const router = require('express').Router()
const ReadingList = require('../models/readingList')
const { Blog } = require('../models/blog')

// POST /api/reading-list  { userId, blogId }
router.post('/', async (req, res) => {
  try {
    const { userId, blogId } = req.body
    const entry = await ReadingList.create({ userId, blogId })
    res.status(201).json(entry)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// GET /api/users/:userId/reading-list
router.get('/users/:userId/reading-list', async (req, res) => {
  const userId = req.params.userId
  const entries = await ReadingList.findAll({ where: { userId }, include: [{ model: Blog, as: 'blog' }] })
  res.json(entries)
})

// PUT /api/reading-list  { userId, blogId, read }
router.put('/', async (req, res) => {
  const { userId, blogId, read } = req.body
  const entry = await ReadingList.findOne({ where: { userId, blogId } })
  if (!entry) return res.status(404).json({ error: 'not found' })
  entry.read = read
  await entry.save()
  res.json(entry)
})

module.exports = router
