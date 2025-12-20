import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import App from './App';

test('shows message when no feedback', () => {
  render(<App />);
  expect(screen.getByText(/Ei yhtään palautetta annettu/i)).toBeTruthy();
});

test('clicking buttons updates statistics', async () => {
  render(<App />);
  const user = userEvent.setup();
  const good = screen.getAllByRole('button', { name: /hyvä/i })[0];
  const neutral = screen.getAllByRole('button', { name: /neutraali/i })[0];
  const bad = screen.getAllByRole('button', { name: /huono/i })[0];

  await user.click(good);
  await user.click(good);
  await user.click(neutral);
  await user.click(bad);

  // Now statistics should be visible in the statistics table
  const table = screen.getByRole('table');
  const goodStat = within(table).getByText(/hyvä/i);
  expect(goodStat.nextSibling.textContent).toContain('2');
  expect(within(table).getByText(/yhteensä/i)).toBeTruthy();
});
