const jwt = require('jsonwebtoken')
const Session = require('../models/session')
const User = require('../models/user')
const { JWT_SECRET = 'secret' } = process.env

module.exports = async (req, res, next) => {
  const auth = req.get('authorization')
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  const token = auth.substring(7)
  let payload
  try {
    payload = jwt.verify(token, JWT_SECRET)
  } catch (err) {
    return res.status(401).json({ error: 'token invalid' })
  }

  const session = await Session.findOne({ where: { token } })
  if (!session || session.revoked) return res.status(401).json({ error: 'session revoked or not found' })

  const user = await User.findByPk(payload.id)
  if (!user) return res.status(401).json({ error: 'user not found' })

  req.user = user
  req.token = token
  next()
}
