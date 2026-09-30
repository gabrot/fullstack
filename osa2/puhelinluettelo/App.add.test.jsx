import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import personService from './services/persons';
import React from 'react';
import { vi, beforeEach, afterEach, test, expect } from 'vitest';
import { cleanup } from '@testing-library/react';

vi.mock('./services/persons');

beforeEach(() => {
  vi.clearAllMocks();
  personService.getAll.mockResolvedValue([{ id: 1, name: 'Arto Hellas', number: '040-123456' }]);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('adds a new person', async () => {
  personService.create.mockResolvedValue({ id: 2, name: 'Ada Lovelace', number: '040-5323523' });

  render(<App />);
  const user = userEvent.setup();

  await waitFor(() => screen.getByText('Arto Hellas 040-123456'));

  await user.type(screen.getByLabelText(/name:/i), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/number:/i), '040-5323523');
  await user.click(screen.getByRole('button', { name: /add/i }));

  expect(await screen.findByText('Ada Lovelace 040-5323523')).toBeDefined();
});

test('deletes a person', async () => {
  personService.remove.mockResolvedValue({});

  render(<App />);
  const user = userEvent.setup();

  await waitFor(() => screen.getByText('Arto Hellas 040-123456'));

  vi.spyOn(window, 'confirm').mockReturnValueOnce(true);

  const items = screen.getAllByRole('listitem');
  const item = items.find((i) => i.textContent.includes('Arto Hellas'));
  await user.click(within(item).getByRole('button', { name: /delete/i }));

  await waitFor(() => expect(screen.queryByText('Arto Hellas 040-123456')).toBeNull());
});

test.each([404, 500])(
  'failed update with status %i only removes a missing person',
  async (status) => {
    personService.update.mockRejectedValueOnce({ response: { status } });
    vi.spyOn(window, 'confirm').mockReturnValueOnce(true);
    render(<App />);
    const user = userEvent.setup();
    await screen.findByText('Arto Hellas 040-123456');
    await user.type(screen.getByLabelText(/name:/i), 'Arto Hellas');
    await user.type(screen.getByLabelText(/number:/i), '09-123456');
    await user.click(screen.getByRole('button', { name: 'add' }));
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain(status === 404 ? 'already been removed' : 'Could not save');
    expect(screen.queryAllByRole('listitem')).toHaveLength(status === 404 ? 0 : 1);
  }
);

test('replaces an existing number only after confirmation', async () => {
  vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true);
  const updated = { id: 1, name: 'Arto Hellas', number: '09-1234567' };
  personService.update.mockResolvedValueOnce(updated);
  const user = userEvent.setup();
  render(<App />);
  await screen.findByText('Arto Hellas 040-123456');
  await user.type(screen.getByLabelText(/name:/i), ' ' + updated.name + ' ');
  await user.type(screen.getByLabelText(/number:/i), updated.number);
  const add = screen.getByRole('button', { name: 'add' });
  await user.click(add);
  expect(personService.update).not.toHaveBeenCalled();
  await user.click(add);
  expect(personService.update).toHaveBeenCalledWith(1, updated);
  await screen.findByText('Arto Hellas 09-1234567');
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(screen.getByRole('status').textContent).toBe('Updated Arto Hellas');
});

test('reports a failed phonebook request', async () => {
  personService.getAll.mockRejectedValueOnce(new Error('offline'));
  render(<App />);
  expect((await screen.findByRole('alert')).textContent).toBe('Could not load the phonebook');
});

test('a failed delete keeps the person visible', async () => {
  vi.spyOn(window, 'confirm').mockReturnValueOnce(true);
  personService.remove.mockRejectedValueOnce(new Error('offline'));
  render(<App />);
  await userEvent.click(await screen.findByRole('button', { name: 'delete' }));
  expect((await screen.findByRole('alert')).textContent).toBe('Could not save changes');
  expect(screen.getByText('Arto Hellas 040-123456')).toBeDefined();
});
