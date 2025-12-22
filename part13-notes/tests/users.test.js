const request = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')

beforeAll(async () => {
  await sequelize.sync({ force: true })
})

afterAll(async () => {
  await sequelize.close()
})

describe('User creation', () => {
  test('creating a user succeeds with valid data', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ username: 'mluukkai', name: 'Matti Luukkainen', password: 'salainen' })
      .expect(201)
    expect(res.body.username).toBe('mluukkai')
    expect(res.body).not.toHaveProperty('passwordHash')
  })

  test('creating a user fails with short password', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ username: 'shorty', name: 'Short Pass', password: 'ab' })
      .expect(400)
    expect(res.body.error).toMatch(/password/i)
  })

  test('creating a user with existing username fails', async () => {
    await request(app)
      .post('/api/users')
      .send({ username: 'mluukkai', name: 'Matti', password: 'another' })
      .expect(400)
  })
})
