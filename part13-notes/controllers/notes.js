const router = require('express').Router()
const Note = require('../models/note')

// GET /api/notes
router.get('/', async (req, res) => {
  const notes = await Note.findAll()
  res.json(notes)
})

// POST /api/notes
router.post('/', async (req, res) => {
  try {
    const note = await Note.create({ ...req.body, date: new Date() })
    res.json(note)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// GET /api/notes/:id
router.get('/:id', async (req, res) => {
  const note = await Note.findByPk(req.params.id)
  if (note) res.json(note)
  else res.status(404).end()
})

// DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
  const note = await Note.findByPk(req.params.id)
  if (note) await note.destroy()
  res.status(204).end()
})

// PUT /api/notes/:id
router.put('/:id', async (req, res) => {
  const note = await Note.findByPk(req.params.id)
  if (!note) return res.status(404).end()
  note.important = req.body.important
  await note.save()
  res.json(note)
})

module.exports = router
