import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect, vi, afterEach } from 'vitest';

// mock axios module to allow controlling get/post behavior in tests
vi.mock('axios', () => {
  const get = vi.fn();
  const post = vi.fn();
  return { default: { get, post } };
});

import App from './App';
import axios from 'axios';

afterEach(() => {
  vi.restoreAllMocks();
});

test('fetches initial resources and creates new ones', async () => {
  const notes = [{ id: 1, content: 'first' }];
  const persons = [{ id: 1, name: 'John', number: '123' }];

  // set up axios mocks
  axios.get.mockImplementation((url) => {
    if (url.endsWith('/notes')) return Promise.resolve({ data: notes });
    if (url.endsWith('/persons')) return Promise.resolve({ data: persons });
    return Promise.resolve({ data: [] });
  });

  axios.post.mockImplementation((url, body) => {
    if (url.endsWith('/notes')) return Promise.resolve({ data: { ...body, id: 2 } });
    if (url.endsWith('/persons')) return Promise.resolve({ data: { ...body, id: 2 } });
    return Promise.resolve({ data: body });
  });

  render(<App />);

  // wait for initial data to appear
  await waitFor(() => expect(screen.getByText(/first/)).toBeDefined());
  expect(screen.getByText(/John 123/)).toBeDefined();

  // create a new note (the first create button is for notes)
  const createButtons = screen.getAllByRole('button', { name: /create/i });
  await userEvent.click(createButtons[0]);
  expect(axios.post).toHaveBeenCalled();
});
