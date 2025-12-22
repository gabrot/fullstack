const { Sequelize } = require('sequelize')
const { DATABASE_URL } = require('./config')

// Use in-memory sqlite when running tests by default, but allow overriding to use Postgres in CI via TEST_DB=postgres
const useSqlite = process.env.NODE_ENV === 'test' && process.env.TEST_DB !== 'postgres'
const sequelize = useSqlite
  ? new Sequelize({ dialect: 'sqlite', storage: ':memory:', logging: false })
  : new Sequelize(DATABASE_URL, { logging: false })

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log('connected to the database')
  } catch (err) {
    console.error('failed to connect to the database', err)
    return process.exit(1)
  }
}

module.exports = { sequelize, connectToDatabase }
