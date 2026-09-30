import React, { useState, useEffect } from 'react';
import personService from './services/persons';
import './index.css';

const Person = ({ person, handleDelete }) => (
  <li>
    {person.name} {person.number} <button onClick={() => handleDelete(person)}>delete</button>
  </li>
);

const PersonForm = ({ onSubmit, name, onNameChange, number, onNumberChange }) => (
  <form onSubmit={onSubmit}>
    <div>
      <label>
        name: <input value={name} onChange={onNameChange} required />
      </label>
    </div>
    <div>
      <label>
        number: <input value={number} onChange={onNumberChange} required />
      </label>
    </div>
    <button type="submit">add</button>
  </form>
);

const Notification = ({ message }) => {
  if (!message) return null;
  return <p role={message.error ? 'alert' : 'status'}>{message.text}</p>;
};

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    personService
      .getAll()
      .then(setPersons)
      .catch(() => {
        setMessage({ text: 'Could not load the phonebook', error: true });
      });
  }, []);

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(null), 5000);
    return () => clearTimeout(timeout);
  }, [message]);

  const handleError = (error, person) => {
    if (person && error.response?.status === 404) {
      setPersons((current) => current.filter((p) => p.id !== person.id));
      setMessage({ text: person.name + ' has already been removed from the server', error: true });
    } else {
      setMessage({ text: error.response?.data?.error || 'Could not save changes', error: true });
    }
  };

  const addPerson = async (event) => {
    event.preventDefault();
    const name = newName.trim();
    const existing = persons.find((p) => p.name === name);
    try {
      if (existing) {
        if (
          !window.confirm(
            name + ' is already added to phonebook, replace the old number with a new one?'
          )
        )
          return;
        const updated = await personService.update(existing.id, { ...existing, number: newNumber });
        setPersons((current) => current.map((p) => (p.id === existing.id ? updated : p)));
        setMessage({ text: 'Updated ' + updated.name });
      } else {
        const created = await personService.create({ name, number: newNumber });
        setPersons((current) => current.concat(created));
        setMessage({ text: 'Added ' + created.name });
      }
      setNewName('');
      setNewNumber('');
    } catch (error) {
      handleError(error, existing);
    }
  };

  const handleDelete = async (person) => {
    if (!window.confirm('Delete ' + person.name + '?')) return;
    try {
      await personService.remove(person.id);
      setPersons((current) => current.filter((p) => p.id !== person.id));
      setMessage({ text: 'Deleted ' + person.name });
    } catch (error) {
      handleError(error, person);
    }
  };

  const personsToShow = persons.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} />
      <label>
        filter shown with <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      <h3>Add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        name={newName}
        onNameChange={(e) => setNewName(e.target.value)}
        number={newNumber}
        onNumberChange={(e) => setNewNumber(e.target.value)}
      />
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
