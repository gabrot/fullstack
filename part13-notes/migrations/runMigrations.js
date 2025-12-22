const path = require('path')
require('dotenv').config()
const { Umzug, SequelizeStorage } = require('umzug')
const { sequelize } = require('../util/db')

const umzug = new Umzug({
  migrations: { glob: path.join(__dirname, '*.js') },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console
})

const run = async () => {
  const args = process.argv.slice(2)
  try {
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
