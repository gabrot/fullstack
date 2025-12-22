const request = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')

beforeAll(async () => {
  await sequelize.sync({ force: true })
  await request(app)
    .post('/api/users')
    .send({ username: 'testuser', name: 'Test User', password: 'sekret' })
})

afterAll(async () => {
  await sequelize.close()
})

describe('Login', () => {
  test('succeeds with correct credentials', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'testuser', password: 'sekret' })
      .expect(200)
    expect(res.body).toHaveProperty('token')
  })

  test('fails with wrong credentials', async () => {
    await request(app)
      .post('/api/login')
      .send({ username: 'testuser', password: 'wrong' })
      .expect(401)
  })
})
