import React, { useState, useEffect } from 'react';
import personService from './services/persons';

const Person = ({ person, handleDelete }) => (
  <li>
    {person.name} {person.number}{' '}
    <button onClick={() => handleDelete(person.id, person.name)}>delete</button>
  </li>
);

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    personService.getAll().then((initialPersons) => setPersons(initialPersons));
  }, []);

  const addPerson = (event) => {
    event.preventDefault();
    const existing = persons.find((p) => p.name === newName);
    if (existing) {
      if (
        window.confirm(
          `${newName} is already added to phonebook, replace the old number with a new one?`
        )
      ) {
        const changedPerson = { ...existing, number: newNumber };
        personService
          .update(existing.id, changedPerson)
          .then((returned) => {
            setPersons(persons.map((p) => (p.id !== existing.id ? p : returned)));
            setNewName('');
            setNewNumber('');
          })
          .catch((error) => {
            alert(`Information of ${existing.name} has already been removed from server`);
            setPersons(persons.filter((p) => p.id !== existing.id));
          });
      }
      return;
    }

    const personObject = { name: newName, number: newNumber };

    personService.create(personObject).then((returnedPerson) => {
      setPersons(persons.concat(returnedPerson));
      setNewName('');
      setNewNumber('');
    });
  };

  const handleDelete = (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    personService.remove(id).then(() => {
      setPersons(persons.filter((p) => p.id !== id));
    });
  };

  const personsToShow =
    filter === ''
      ? persons
      : persons.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <h2>Phonebook</h2>

      <div>
        filter shown with <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>

      <h3>Add a new</h3>
      <form onSubmit={addPerson}>
        <div>
          <label htmlFor="name">name: </label>
          <input id="name" value={newName} onChange={(e) => setNewName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="number">number: </label>
          <input id="number" value={newNumber} onChange={(e) => setNewNumber(e.target.value)} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h3>Numbers</h3>
      <ul>
        {personsToShow.map((person) => (
          <Person key={person.id} person={person} handleDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
};

export default App;
