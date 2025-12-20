import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect, vi } from 'vitest';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

test('full app rendering/navigating', async () => {
  render(<App />);

  // Home should be shown
  expect(screen.getByText(/Software anecdotes/i)).toBeDefined();

  // Navigate to anecdotes (click link)
  const anecdotesLink = screen.getAllByRole('link', { name: /anecdotes/i })[0];
  await userEvent.click(anecdotesLink);
  // list item should be present
  expect(screen.getByText(/If it hurts, do it more often/i)).toBeDefined();

  // Click first anecdote link
  await userEvent.click(screen.getByText(/If it hurts, do it more often/i));
  expect(screen.getByText(/has 0 votes/i)).toBeDefined();
});

test('creation of a new anecdote', async () => {
  render(<App />);

  const createLink = screen.getAllByRole('link', { name: /create new/i })[0];
  await userEvent.click(createLink);
  await userEvent.type(screen.getByRole('textbox', { name: /content/i }), 'my anecdote');
  await userEvent.type(screen.getByRole('textbox', { name: /author/i }), 'me');
  await userEvent.type(
    screen.getByRole('textbox', { name: /url for more info/i }),
    'http://example.com'
  );
  await userEvent.click(screen.getByRole('button', { name: /create/i }));

  // After creating, anecdotes list should contain new anecdote
  const anecdotesLink2 = screen.getAllByRole('link', { name: /anecdotes/i })[0];
  await userEvent.click(anecdotesLink2);
  expect(screen.getByRole('link', { name: /my anecdote/i })).toBeDefined();
});

test('reset clears inputs and no invalid prop warnings are printed', async () => {
  // spy on console.error to detect prop warnings
  const errorSpy = vi.spyOn(console, 'error');
  errorSpy.mockImplementation(() => {});

  render(<App />);

  const createLink = screen.getAllByRole('link', { name: /create new/i })[0];
  await userEvent.click(createLink);

  const contentInput = screen.getByRole('textbox', { name: /content/i });
  const authorInput = screen.getByRole('textbox', { name: /author/i });
  const urlInput = screen.getByRole('textbox', { name: /url for more info/i });

  await userEvent.type(contentInput, 'reset test');
  await userEvent.type(authorInput, 'me');
  await userEvent.type(urlInput, 'http://example.com');

  expect(contentInput.value).toBe('reset test');
  await userEvent.click(screen.getByRole('button', { name: /reset/i }));

  expect(contentInput.value).toBe('');
  expect(authorInput.value).toBe('');
  expect(urlInput.value).toBe('');

  // ensure no console error was called (like invalid prop warnings)
  expect(errorSpy).not.toHaveBeenCalled();

  errorSpy.mockRestore();
});
