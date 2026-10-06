require('express-async-errors');
const path = require('node:path');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const Person = require('./models/person');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'dist')));
app.use(express.json());

morgan.token('body', (req) => {
  if (req.method === 'POST' && process.env.NODE_ENV === 'development') {
    return JSON.stringify({ name: req.body.name, number: req.body.number });
  }
});
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));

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
  const removed = await Person.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).end();
  res.status(204).end();
});

app.post('/api/persons', async (req, res) => {
  const body = req.body;
  const person = new Person({ name: body.name, number: body.number });
  const saved = await person.save();
  res.status(201).json(saved);
});

app.put('/api/persons/:id', async (req, res) => {
  const person = await Person.findById(req.params.id);
  if (!person) return res.status(404).end();
  person.number = req.body.number;
  res.json(await person.save());
});

app.get('/info', async (req, res) => {
  const count = await Person.countDocuments({});
  const date = new Date();
  res.send(`<p>Phonebook has info for ${count} people</p><p>${date}</p>`);
});

// Unknown endpoint middleware
app.use((req, res) => {
  res.status(404).json({ error: 'unknown endpoint' });
});

// Error handling middleware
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
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
  await mongoose.connect(process.env.MONGODB_URI);
};

module.exports = { app, connectDB };
