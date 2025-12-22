const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const router = require('express').Router()
const User = require('../models/user')
const { JWT_SECRET = 'secret' } = process.env

// POST /api/login
router.post('/', async (req, res) => {
  const { username, password } = req.body
  const user = await User.findOne({ where: { username } })
  if (!user) return res.status(401).json({ error: 'invalid username or password' })

  const passwordCorrect = await bcrypt.compare(password, user.passwordHash)
  if (!passwordCorrect) return res.status(401).json({ error: 'invalid username or password' })

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' })
  // persist session for revocation support
  const Session = require('../models/session')
  const decoded = jwt.decode(token)
  const expiresAt = decoded && decoded.exp ? new Date(decoded.exp * 1000) : null
  await Session.create({ token, userId: user.id, expiresAt })
  res.json({ token, username: user.username, name: user.name })
})

module.exports = router
