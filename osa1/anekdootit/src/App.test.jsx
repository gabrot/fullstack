import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import App from './App';

test('random anecdote changes and voting works', async () => {
  render(<App />);
  const user = userEvent.setup();

  const next = screen.getByRole('button', { name: /Seuraava anekdootti/i });
  const vote = screen.getByRole('button', { name: /Äänestä/i });

  const dayHeading = screen.getByRole('heading', { name: /Päivän anekdootti/i });
  const initialTextEl = dayHeading.nextElementSibling;
  const initialText = initialTextEl.textContent;

  await user.click(next);
  // after clicking next the displayed anecdote should change
  const newTextEl = dayHeading.nextElementSibling;
  const newText = newTextEl.textContent;
  expect(newText).not.toBe(initialText);

  // vote and ensure vote count increases
  const votesEl = dayHeading.nextElementSibling.nextElementSibling;
  const countBeforeMatch = votesEl.textContent.match(/\d+/);
  const countBefore = countBeforeMatch ? parseInt(countBeforeMatch[0]) : 0;
  await user.click(vote);
  const countAfterMatch = votesEl.textContent.match(/\d+/);
  const countAfter = countAfterMatch ? parseInt(countAfterMatch[0]) : 0;
  expect(countAfter).toBeGreaterThanOrEqual(countBefore + 1);
});
