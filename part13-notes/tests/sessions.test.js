const request = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')

beforeAll(async () => {
  await sequelize.sync({ force: true })
})

afterAll(async () => {
  await sequelize.close()
})

describe('Sessions & revocation', () => {
  test('revoked token cannot be used for protected actions', async () => {
    // create user and login
    await request(app).post('/api/users').send({ username: 'suser', name: 'S User', password: 'sekret' })
    const login = await request(app).post('/api/login').send({ username: 'suser', password: 'sekret' })
    const token = login.body.token

    // can create blog with token
    await request(app).post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'T1', author: 'A', url: 'http://x' }).expect(201)

    // revoke session
    await request(app).post('/api/sessions/revoke').send({ token }).expect(200)

    // subsequent protected action should fail
    await request(app).post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'T2', author: 'A', url: 'http://x' }).expect(401)
  })

  test('logout (DELETE /api/sessions) revokes current token', async () => {
    await request(app).post('/api/users').send({ username: 'suser2', name: 'S User2', password: 'sekret' })
    const login = await request(app).post('/api/login').send({ username: 'suser2', password: 'sekret' })
    const token = login.body.token

    // logout via DELETE
    await request(app).delete('/api/sessions').set('Authorization', `Bearer ${token}`).expect(204)

    // token should be revoked
    await request(app).post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'T3', author: 'A', url: 'http://x' }).expect(401)
  })
})
