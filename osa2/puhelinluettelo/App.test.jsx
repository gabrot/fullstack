import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, test, expect } from 'vitest';
import App from './App';
import personService from './services/persons';

vi.mock('./services/persons');

test('filters loaded names without regard to case and restores the list', async () => {
  personService.getAll.mockResolvedValue([
    { id: 1, name: 'Arto Hellas', number: '040-123456' },
    { id: 2, name: 'Ada Lovelace', number: '040-5323523' },
  ]);
  const user = userEvent.setup();
  render(<App />);
  await screen.findByText('Arto Hellas 040-123456');
  const filter = screen.getByLabelText('filter shown with');
  await user.type(filter, 'LOVE');
  expect(screen.queryByText('Arto Hellas 040-123456')).toBeNull();
  expect(screen.getByText('Ada Lovelace 040-5323523')).toBeDefined();
  await user.clear(filter);
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
});
