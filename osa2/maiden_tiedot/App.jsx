import React, { useEffect, useState } from 'react';
import countryService from './services/countries';

const Weather = ({ capital, coordinates }) => {
  const [weather, setWeather] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    countryService
      .getWeather(coordinates)
      .then((data) => {
        if (active) setWeather(data);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [coordinates]);

  if (failed) return <p role="alert">Weather unavailable</p>;
  if (!weather) return <p>Loading weather…</p>;
  return (
    <section>
      <h3>Weather in {capital}</h3>
      <div>Temperature {weather.temperature_2m} °C</div>
      <div>Wind {weather.wind_speed_10m} m/s</div>
      <a href="https://open-meteo.com/">Weather data by Open-Meteo</a>
    </section>
  );
};

const CountryDetails = ({ country }) => {
  if (!country) return null;
  const languages = country.languages ? Object.values(country.languages).join(', ') : '';
  return (
    <div>
      <h2>{country.name.common}</h2>
      <div>capital {country.capital ? country.capital.join(', ') : ''}</div>
      <div>area {country.area} km²</div>
      <div>population {country.population}</div>
      <h3>languages</h3>
      <div>{languages}</div>
      <img src={country.flags?.png} alt={`flag of ${country.name.common}`} width={150} />
      {country.capital?.length > 0 && country.capitalInfo?.latlng && (
        <Weather
          key={country.cca3}
          capital={country.capital[0]}
          coordinates={country.capitalInfo.latlng}
        />
      )}
    </div>
  );
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    countryService
      .getAll()
      .then(setCountries)
      .catch(() => setFailed(true));
  }, []);

  const countriesToShow = countries.filter((c) =>
    c.name.common.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Countries</h2>
      {failed && <p role="alert">Could not load countries</p>}
      <label>
        find countries{' '}
        <input
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setSelected(null);
          }}
        />
      </label>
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
