const assert = require('node:assert/strict');
const { test, before, after, beforeEach } = require('node:test');
const request = require('supertest');
const mongoose = require('mongoose');

const { MongoMemoryServer } = require('mongodb-memory-server');
const { app } = require('../app');
const Person = require('../models/person');

let mongoServer;

const initialPersons = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '39-445323523' },
  { name: 'Dan Abramov', number: '12-43234345' },
];

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

beforeEach(async () => {
  await Person.deleteMany({});
  await Person.insertMany(initialPersons);
});

after(async () => {
  await mongoose.disconnect();
  await mongoServer?.stop();
});

test('persons are returned as json', async () => {
  await request(app)
    .get('/api/persons')
    .expect(200)
    .expect('Content-Type', /application\/json/);
});

test('there are three persons', async () => {
  const res = await request(app).get('/api/persons');
  assert.equal(res.body.length, 3);
});

test('a specific person is within the returned persons', async () => {
  const res = await request(app).get('/api/persons');
  const names = res.body.map((p) => p.name);
  assert.ok(names.includes('Dan Abramov'));
});

test('view a specific person', async () => {
  const person = await Person.findOne({ name: 'Ada Lovelace' });
  const res = await request(app).get(`/api/persons/${person._id}`).expect(200);
  assert.equal(res.body.name, 'Ada Lovelace');
});

test('404 for nonexisting id', async () => {
  const validNonexistingId = new mongoose.Types.ObjectId();
  await request(app).get(`/api/persons/${validNonexistingId}`).expect(404);
});

test('add a valid person', async () => {
  const newPerson = { name: 'New Person', number: '555-1234' };
  await request(app)
    .post('/api/persons')
    .send(newPerson)
    .expect(201)
    .expect('Content-Type', /application\/json/);

  const res = await request(app).get('/api/persons');
  assert.equal(res.body.length, 4);
  const names = res.body.map((p) => p.name);
  assert.ok(names.includes('New Person'));
});

test('person without name is rejected', async () => {
  const newPerson = { number: '555-1234' };
  await request(app).post('/api/persons').send(newPerson).expect(400);
});

test('person without number is rejected', async () => {
  const newPerson = { name: 'No Number' };
  await request(app).post('/api/persons').send(newPerson).expect(400);
});

test('duplicate name is rejected', async () => {
  const newPerson = { name: 'Arto Hellas', number: '040-000000' };
  await request(app).post('/api/persons').send(newPerson).expect(400);
});

test('deletion of a person', async () => {
  const personsBefore = await Person.find({});
  assert.equal(personsBefore.length, 3);
  const idToDelete = personsBefore.find((person) => person.name === 'Arto Hellas')._id;
  await request(app).delete(`/api/persons/${idToDelete}`).expect(204);
  const personsAfter = await Person.find({});
  assert.equal(personsAfter.length, 2);
  const names = personsAfter.map((p) => p.name);
  assert.ok(!names.includes('Arto Hellas'));
});

test('info endpoint returns count and date', async () => {
  const start = Date.now();
  const res = await request(app).get('/info').expect(200);
  assert.ok(res.text.includes('Phonebook has info for 3 people'));
  const date = Date.parse(res.text.trim().match(/<p>([^<]+)<\/p>$/)[1]);
  assert.ok(date >= start - 1000);
  assert.ok(date <= Date.now());
});

test('updates the stored number without replacing the name', async () => {
  const person = await Person.findOne({ name: 'Arto Hellas' });
  const url = '/api/persons/' + person.id;
  const response = await request(app).put(url).send({ number: '09-1234556' }).expect(200);
  assert.equal(response.body.name, person.name);
  const stored = await request(app).get(url).expect(200);
  assert.equal(stored.body.number, '09-1234556');
});

for (const number of ['1234556', '1-22334455', '10-22-334455', '09-1234', '040-1234a']) {
  test(`rejects invalid number ${number} on creation and update`, async () => {
    const person = await Person.findOne({ name: 'Arto Hellas' });
    const res = await request(app)
      .post('/api/persons')
      .send({ name: 'New Person', number })
      .expect(400);
    assert.match(res.body.error, /number/);
    await request(app)
      .put('/api/persons/' + person.id)
      .send({ number })
      .expect(400);
    assert.equal((await Person.findById(person.id)).number, person.number);
  });
}

test('rejects short names', async () => {
  const res = await request(app)
    .post('/api/persons')
    .send({ name: 'Al', number: '040-1234567' })
    .expect(400);
  assert.match(res.body.error, /name/);
});

test('rejects malformed ids and updates of missing people', async () => {
  await request(app).get('/api/persons/invalid').expect(400);
  const url = '/api/persons/' + new mongoose.Types.ObjectId();
  await request(app).put(url).send({ number: '040-1234567' }).expect(404);
  await request(app).delete(url).expect(404);
});
