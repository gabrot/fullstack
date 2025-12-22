const request = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')

beforeAll(async () => {
  // ensure DB schema is in sync for test runs
  await sequelize.sync({ force: true })
})

afterAll(async () => {
  await sequelize.close()
})

describe('Notes API', () => {
  test('GET /api/notes returns empty array initially', async () => {
    const res = await request(app).get('/api/notes')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body).toHaveLength(0)
  })

  test('POST /api/notes creates a note', async () => {
    const res = await request(app)
      .post('/api/notes')
      .send({ content: 'Test note', important: true })
      .expect(200)
    expect(res.body.content).toBe('Test note')
    expect(res.body.important).toBe(true)
  })

  test('GET /api/notes/:id returns created note', async () => {
    const created = await request(app).post('/api/notes').send({ content: 'another', important: false })
    const res = await request(app).get(`/api/notes/${created.body.id}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.content).toBe('another')
  })

  test('PUT /api/notes/:id updates important flag', async () => {
    const created = await request(app).post('/api/notes').send({ content: 'update me', important: false })
    const res = await request(app).put(`/api/notes/${created.body.id}`).send({ important: true })
    expect(res.statusCode).toBe(200)
    expect(res.body.important).toBe(true)
  })

  test('DELETE /api/notes/:id deletes note', async () => {
    const created = await request(app).post('/api/notes').send({ content: 'delete me', important: false })
    await request(app).delete(`/api/notes/${created.body.id}`).expect(204)
    await request(app).get(`/api/notes/${created.body.id}`).expect(404)
  })
})
