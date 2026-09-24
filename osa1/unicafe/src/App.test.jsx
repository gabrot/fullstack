import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import App from './App';

test('shows only the message before the first vote', () => {
  render(<App />);
  expect(screen.getByText('Ei yhtään palautetta annettu')).toBeInTheDocument();
  expect(screen.queryByRole('table')).toBeNull();
});

test('updates all six statistics after feedback', async () => {
  render(<App />);
  const user = userEvent.setup();
  for (const name of ['hyvä', 'hyvä', 'neutraali', 'huono']) {
    await user.click(screen.getByRole('button', { name }));
  }

  for (const name of [
    'hyvä 2',
    'neutraali 1',
    'huono 1',
    'yhteensä 4',
    'keskiarvo 0.3',
    'positiivisia 50.0 %',
  ]) {
    expect(screen.getByRole('row', { name })).toBeInTheDocument();
  }
});
