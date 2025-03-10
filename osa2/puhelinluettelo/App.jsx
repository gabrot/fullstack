import React, { useState, useEffect } from 'react';
import personService from './services/persons';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';
import Notification from './components/Notification';

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [filter, setFilter] = useState('');
  const [notification, setNotification] = useState({ message: null, type: 'success' });

  useEffect(() => {
    personService.getAll().then((initialPersons) => setPersons(initialPersons));
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: null, type: 'success' }), 5000);
  };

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
            showNotification(`Updated ${returned.name}`);
          })
          .catch(() => {
            showNotification(
              `Information of ${existing.name} has already been removed from server`,
              'error'
            );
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
      showNotification(`Added ${returnedPerson.name}`);
    });
  };

  const handleDelete = (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    personService.remove(id).then(() => {
      setPersons(persons.filter((p) => p.id !== id));
      showNotification(`Deleted ${name}`);
    });
  };

  const personsToShow =
    filter === ''
      ? persons
      : persons.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification.message} type={notification.type} />
      <Filter filter={filter} handleFilterChange={(e) => setFilter(e.target.value)} />
      <h3>Add a new</h3>
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={(e) => setNewName(e.target.value)}
        newNumber={newNumber}
        handleNumberChange={(e) => setNewNumber(e.target.value)}
      />
      <h3>Numbers</h3>
      <Persons persons={personsToShow} handleDelete={handleDelete} />
    </div>
  );
};

export default App;
