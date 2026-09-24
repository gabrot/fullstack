import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

afterEach(() => vi.restoreAllMocks());

test('votes stay with the selected anecdote and the leader stays visible', async () => {
  const user = userEvent.setup();
  render(<App />);
  const next = screen.getByRole('button', { name: 'Seuraava anekdootti' });
  const random = vi.spyOn(Math, 'random').mockReturnValue(0.99);

  await user.click(next);
  const last = 'The only way to go fast, is to go well.';
  expect(screen.getByText(last)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Äänestä' }));
  expect(screen.getAllByText(last)).toHaveLength(2);
  expect(screen.getAllByText('Ääniä: 1')).toHaveLength(2);

  random.mockReturnValue(0);
  await user.click(next);
  expect(screen.getByText('If it hurts, do it more often.')).toBeInTheDocument();
  expect(screen.getByText('Ääniä: 0')).toBeInTheDocument();
  expect(screen.getByText(last)).toBeInTheDocument();
  expect(screen.getByText('Ääniä: 1')).toBeInTheDocument();
});
