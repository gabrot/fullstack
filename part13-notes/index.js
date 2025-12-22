require('dotenv').config()
const { connectToDatabase } = require('./util/db')
const app = require('./app')

const start = async () => {
  await connectToDatabase()
  // run migrations automatically when app starts in docker-compose (optional)
  // if you prefer to run manually: `npm run migrate`
  const PORT = process.env.PORT || 3001
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
}

if (require.main === module) {
  start()
}

module.exports = { start }
