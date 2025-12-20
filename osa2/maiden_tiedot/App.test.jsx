import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import countryService from './services/countries';
import React from 'react';
import { vi, test, expect } from 'vitest';

vi.mock('./services/countries');

test('shows country details when filtered to single match', async () => {
  countryService.getAll.mockResolvedValue([
    {
      cca3: 'FIN',
      name: { common: 'Finland' },
      capital: ['Helsinki'],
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
});
