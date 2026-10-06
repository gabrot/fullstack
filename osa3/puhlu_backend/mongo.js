require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/person');

const run = async () => {
  const [password, name, number] = process.argv.slice(2);
  if (![3, 5].includes(process.argv.length) || !process.env.MONGODB_URI) {
    console.error('Set MONGODB_URI and run node mongo.js password [name number]');
    process.exitCode = 1;
    return;
  }
  const uri = process.env.MONGODB_URI.replace('<password>', () => encodeURIComponent(password));
  await mongoose.connect(uri);
  if (name !== undefined) {
    await Person.create({ name, number });
    console.log('added', name, 'number', number, 'to phonebook');
  } else {
    console.log('phonebook:');
    const persons = await Person.find({});
    persons.forEach((person) => console.log(person.name, person.number));
  }
};

run()
  .catch((error) => {
    console.error(error.name === 'ValidationError' ? error.message : 'Phonebook operation failed');
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
