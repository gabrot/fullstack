import React, { useEffect, useState } from 'react';
import countryService from './services/countries';

const CountryDetails = ({ country }) => {
  if (!country) return null;
  const languages = country.languages ? Object.values(country.languages).join(', ') : '';
  return (
    <div>
      <h2>{country.name.common}</h2>
      <div>capital {country.capital ? country.capital.join(', ') : ''}</div>
      <div>population {country.population}</div>
      <h3>languages</h3>
      <div>{languages}</div>
      <img src={country.flags?.png} alt={`flag of ${country.name.common}`} width={150} />
    </div>
  );
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    countryService.getAll().then((data) => setCountries(data));
  }, []);

  const countriesToShow = countries.filter((c) =>
    c.name.common.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Countries</h2>
      find countries{' '}
      <input
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          setSelected(null);
        }}
      />
      {filter === '' ? null : (
        <div>
          {countriesToShow.length > 10 && <div>Too many matches, specify another filter</div>}
          {countriesToShow.length > 1 && countriesToShow.length <= 10 && (
            <ul>
              {countriesToShow.map((c) => (
                <li key={c.cca3}>
                  {c.name.common} <button onClick={() => setSelected(c)}>show</button>
                </li>
              ))}
            </ul>
          )}
          {countriesToShow.length === 1 && <CountryDetails country={countriesToShow[0]} />}
          {selected && <CountryDetails country={selected} />}
        </div>
      )}
    </div>
  );
};

export default App;
