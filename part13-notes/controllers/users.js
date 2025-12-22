const bcrypt = require('bcryptjs')
const router = require('express').Router()
const User = require('../models/user')

// POST /api/users
router.post('/', async (req, res) => {
  try {
    const { username, name, password } = req.body
    if (!password || password.length < 3) {
      return res.status(400).json({ error: 'password must be at least 3 characters long' })
    }
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)
    const user = await User.create({ username, name, passwordHash })
    res.status(201).json({ id: user.id, username: user.username, name: user.name })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router
