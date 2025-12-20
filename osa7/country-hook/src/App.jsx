import React, { useState } from 'react';
import useCountry from './hooks/useCountry';

const CountryDisplay = ({ country }) => {
  if (!country) return <div>not found...</div>;
  return (
    <div>
      <h2>{country.name?.common}</h2>
      <div>capital: {country.capital?.[0]}</div>
      <div>population: {country.population}</div>
      <img
        alt={`flag of ${country.name?.common}`}
        src={country.flags?.png}
        style={{ width: '150px' }}
      />
    </div>
  );
};

const App = () => {
  const [name, setName] = useState('');
  const [query, setQuery] = useState('');
  const country = useCountry(query);

  const handleFind = (e) => {
    e.preventDefault();
    setQuery(name);
  };

  return (
    <div>
      <h1>Country info</h1>
      <form onSubmit={handleFind}>
        <input aria-label="country" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">find</button>
      </form>
      {query === '' ? null : <CountryDisplay country={country} />}
    </div>
  );
};

export default App;
