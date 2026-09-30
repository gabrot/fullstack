import axios from 'axios';

const getAll = async () => {
  const response = await axios.get('https://studies.cs.helsinki.fi/restcountries/api/all');
  return response.data;
};

const getWeather = async ([latitude, longitude]) => {
  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,wind_speed_10m',
      wind_speed_unit: 'ms',
    },
  });
  return response.data.current;
};

export default { getAll, getWeather };
