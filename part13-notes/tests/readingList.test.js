const request = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')

beforeAll(async () => {
  await sequelize.sync({ force: true })
})

afterAll(async () => {
  await sequelize.close()
})

describe('Reading list', () => {
  test('add blog to reading list and update read flag', async () => {
    const user = await request(app).post('/api/users').send({ username: 'reader', name: 'Reader', password: 'sekret' })
    // login to obtain token for creating a protected blog
    const login = await request(app).post('/api/login').send({ username: 'reader', password: 'sekret' })
    const token = login.body.token

    const blog = await request(app).post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'Post', author: 'Auth', url: 'http://x' })

    const add = await request(app).post('/api/reading-list').send({ userId: user.body.id, blogId: blog.body.id }).expect(201)
    expect(add.body.read).toBe(false)

    const list = await request(app).get(`/api/reading-list/users/${user.body.id}/reading-list`).expect(200)
    expect(list.body.length).toBe(1)
    expect(list.body[0].read).toBe(false)

    await request(app).put('/api/reading-list').send({ userId: user.body.id, blogId: blog.body.id, read: true }).expect(200)

    const list2 = await request(app).get(`/api/reading-list/users/${user.body.id}/reading-list`).expect(200)
    expect(list2.body[0].read).toBe(true)
  })
})
