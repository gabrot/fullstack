const request = require('supertest');
const mongoose = require('mongoose');

jest.setTimeout(30000);
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app } = require('../app');
const Person = require('../models/person');

let mongoServer;

const initialPersons = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '39-44-5323523' },
  { name: 'Dan Abramov', number: '12-43-234345' },
];

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

beforeEach(async () => {
  await Person.deleteMany({});
  await Person.insertMany(initialPersons);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongoServer.stop();
});

test('persons are returned as json', async () => {
  await request(app)
    .get('/api/persons')
    .expect(200)
    .expect('Content-Type', /application\/json/);
});

test('there are three persons', async () => {
  const res = await request(app).get('/api/persons');
  expect(res.body).toHaveLength(3);
});

test('a specific person is within the returned persons', async () => {
  const res = await request(app).get('/api/persons');
  const names = res.body.map((p) => p.name);
  expect(names).toContain('Dan Abramov');
});

test('view a specific person', async () => {
  const persons = await Person.find({});
  const person = persons[1];
  const res = await request(app).get(`/api/persons/${person._id}`).expect(200);
  expect(res.body.name).toBe('Ada Lovelace');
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
  expect(res.body).toHaveLength(4);
  const names = res.body.map((p) => p.name);
  expect(names).toContain('New Person');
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
  expect(personsBefore).toHaveLength(3);
  const idToDelete = personsBefore[0]._id;
  await request(app).delete(`/api/persons/${idToDelete}`).expect(204);
  const personsAfter = await Person.find({});
  expect(personsAfter).toHaveLength(2);
  const names = personsAfter.map((p) => p.name);
  expect(names).not.toContain('Arto Hellas');
});

test('info endpoint returns count and date', async () => {
  const res = await request(app).get('/info').expect(200);
  expect(res.text).toContain('Phonebook has info for 3 people');
});
