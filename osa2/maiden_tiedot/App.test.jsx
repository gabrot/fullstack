import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import countryService from './services/countries';
import React from 'react';
import { afterEach, vi, test, expect } from 'vitest';

vi.mock('./services/countries');
afterEach(cleanup);

test('shows country details when filtered to single match', async () => {
  countryService.getWeather.mockResolvedValue({ temperature_2m: 3, wind_speed_10m: 4.5 });
  countryService.getAll.mockResolvedValue([
    {
      cca3: 'FIN',
      name: { common: 'Finland' },
      capital: ['Helsinki'],
      capitalInfo: { latlng: [60.17, 24.93] },
      population: 5516956,
      languages: { fin: 'Finnish', swe: 'Swedish' },
      flags: { png: 'http://flag' },
    },
    { cca3: 'SWE', name: { common: 'Sweden' } },
  ]);

  render(<App />);
  const user = userEvent.setup();

  await user.type(screen.getByRole('textbox'), 'Fin');

  await waitFor(() => expect(screen.getByText('Finland')).toBeDefined());
  expect(screen.getByText('capital Helsinki')).toBeDefined();
  expect(await screen.findByText('Temperature 3 °C')).toBeDefined();
  expect(screen.getByText('Wind 4.5 m/s')).toBeDefined();
  expect(countryService.getWeather).toHaveBeenCalledWith([60.17, 24.93]);
});

test('show opens a country and leaves its details visible if weather fails', async () => {
  countryService.getAll.mockResolvedValue([
    { cca3: 'ISL', name: { common: 'Iceland' } },
    {
      cca3: 'FIN',
      name: { common: 'Finland' },
      capital: ['Helsinki'],
      capitalInfo: { latlng: [60.17, 24.93] },
    },
  ]);
  countryService.getWeather.mockRejectedValueOnce(new Error('offline'));
  const user = userEvent.setup();
  render(<App />);
  const input = screen.getByRole('textbox');
  await user.type(input, 'LAND');
  const buttons = await screen.findAllByRole('button', { name: 'show' });
  await user.click(buttons[1]);
  expect((await screen.findByRole('alert')).textContent).toBe('Weather unavailable');
  expect(screen.getByText('capital Helsinki')).toBeDefined();
  await user.clear(input);
  expect(screen.queryByText('capital Helsinki')).toBeNull();
});

test('more than ten matches asks for a narrower search', async () => {
  countryService.getAll.mockResolvedValue(
    Array.from({ length: 11 }, (_, i) => ({ cca3: String(i), name: { common: 'Country ' + i } }))
  );
  render(<App />);
  await userEvent.type(screen.getByRole('textbox'), 'country');
  await screen.findByText('Too many matches, specify another filter');
  expect(screen.queryByRole('button', { name: 'show' })).toBeNull();
});

test('reports a failed country list request', async () => {
  countryService.getAll.mockRejectedValueOnce(new Error('offline'));
  render(<App />);
  expect((await screen.findByRole('alert')).textContent).toBe('Could not load countries');
});
