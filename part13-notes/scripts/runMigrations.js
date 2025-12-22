const path = require('path')
require('dotenv').config()
const { Umzug, SequelizeStorage } = require('umzug')
const { sequelize } = require('../util/db')

const umzug = new Umzug({
  migrations: { glob: path.join(__dirname, '..', 'migrations', '*.js') },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console
})

const waitForDb = async (retries = 20, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      await sequelize.authenticate()
      return
    } catch (err) {
      console.log(`DB not ready yet, retry ${i + 1}/${retries}...`)
      await new Promise((r) => setTimeout(r, delay))
    }
  }
  throw new Error('Database did not become available in time')
}

const run = async () => {
  const args = process.argv.slice(2)
  try {
    await waitForDb()
    if (args[0] === 'down') {
      console.log('Reverting last migration...')
      await umzug.down()
    } else {
      console.log('Applying pending migrations...')
      await umzug.up()
    }
    console.log('Migrations finished')
  } catch (err) {
    console.error('Migration failed', err)
    process.exit(1)
  } finally {
    await sequelize.close()
  }
}

run()
