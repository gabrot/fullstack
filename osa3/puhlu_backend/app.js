require('express-async-errors');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const Person = require('./models/person');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.static('dist'));
app.use(express.json());

morgan.token('body', (req) => JSON.stringify(req.body));
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));

app.get('/', (req, res) => {
  res.send('<h1>Phonebook backend</h1>');
});

app.get('/api/persons', async (req, res) => {
  const persons = await Person.find({});
  res.json(persons);
});

app.get('/api/persons/:id', async (req, res) => {
  const person = await Person.findById(req.params.id);
  if (person) {
    res.json(person);
  } else {
    res.status(404).end();
  }
});

app.delete('/api/persons/:id', async (req, res) => {
  await Person.findByIdAndRemove(req.params.id);
  res.status(204).end();
});

app.post('/api/persons', async (req, res) => {
  const body = req.body;
  const person = new Person({ name: body.name, number: body.number });
  const saved = await person.save();
  res.status(201).json(saved);
});

app.get('/info', async (req, res) => {
  const count = await Person.countDocuments({});
  const date = new Date();
  res.send(`<p>Phonebook has info for ${count} people</p><p>${date}</p>`);
});

app.put('/api/persons/:id', async (req, res) => {
  const { name, number } = req.body;
  const updatedPerson = await Person.findByIdAndUpdate(
    req.params.id,
    { name, number },
    { new: true, runValidators: true, context: 'query' }
  );
  if (updatedPerson) {
    res.json(updatedPerson);
  } else {
    res.status(404).end();
  }
});

// unknown endpoint middleware
app.use((req, res) => {
  res.status(404).json({ error: 'unknown endpoint' });
});

// error handling
app.use((error, req, res, next) => {
  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id' });
  } else if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message });
  } else if (error.code === 11000) {
    return res.status(400).json({ error: 'name must be unique' });
  }
  next(error);
});

// DB connection helper for index.js / tests
const connectDB = async () => {
  const url = process.env.MONGODB_URI;
  if (url) {
    await mongoose.connect(url);
  }
};

module.exports = { app, connectDB };
