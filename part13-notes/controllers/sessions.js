const router = require('express').Router()
const Session = require('../models/session')

// POST /api/sessions/revoke  { token }
router.post('/revoke', async (req, res) => {
  const { token } = req.body
  const session = await Session.findOne({ where: { token } })
  if (!session) return res.status(404).json({ error: 'session not found' })
  session.revoked = true
  await session.save()
  res.json({ revoked: true })
})

// DELETE /api/sessions (logout) - revoke current token
router.delete('/', async (req, res) => {
  const auth = req.get('authorization')
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  const token = auth.substring(7)
  const session = await Session.findOne({ where: { token } })
  if (!session) return res.status(404).json({ error: 'session not found' })
  session.revoked = true
  await session.save()
  res.status(204).end()
})

module.exports = router
