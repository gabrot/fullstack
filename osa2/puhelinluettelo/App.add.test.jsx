import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import personService from './services/persons';
import React from 'react';
import { vi, beforeEach, afterEach, test, expect } from 'vitest';
import { cleanup } from '@testing-library/react';

vi.mock('./services/persons');

beforeEach(() => {
  personService.getAll.mockResolvedValue([{ id: 1, name: 'Arto Hellas', number: '040-123456' }]);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('adds a new person', async () => {
  personService.create.mockResolvedValue({ id: 2, name: 'Ada Lovelace', number: '39-44-5323523' });

  render(<App />);
  const user = userEvent.setup();

  await waitFor(() => screen.getByText('Arto Hellas 040-123456'));

  await user.type(screen.getByLabelText(/name:/i), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/number:/i), '39-44-5323523');
  await user.click(screen.getByRole('button', { name: /add/i }));

  expect(await screen.findByText('Ada Lovelace 39-44-5323523')).toBeDefined();
});

test('deletes a person', async () => {
  personService.remove.mockResolvedValue({});

  render(<App />);
  const user = userEvent.setup();

  await waitFor(() => screen.getByText('Arto Hellas 040-123456'));

  // mock window.confirm to accept deletion
  vi.spyOn(window, 'confirm').mockReturnValueOnce(true);

  // click delete button in the person's list item (find the correct list item)
  const items = screen.getAllByRole('listitem');
  const item = items.find((i) => i.textContent.includes('Arto Hellas'));
  const { within } = require('@testing-library/dom');
  await user.click(within(item).getByRole('button', { name: /delete/i }));

  // expect the person to be removed from the UI
  await waitFor(() => expect(screen.queryByText('Arto Hellas 040-123456')).toBeNull());
});
