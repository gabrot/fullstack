import React, { useEffect, useState } from 'react';
import axios from 'axios';
import countryService from './services/countries';

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!capital) return;
    const apiKey = import.meta.env.VITE_WEATHER_KEY;
    if (!apiKey) return;
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${apiKey}&units=metric`
      )
      .then((response) => setWeather(response.data));
  }, [capital]);

  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div>
      <h3>Weather in {capital}</h3>
      <div>temperature {weather.main.temp} Celsius</div>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <div>wind {weather.wind.speed} m/s</div>
    </div>
  );
};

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
      <Weather capital={country.capital ? country.capital[0] : null} />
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
