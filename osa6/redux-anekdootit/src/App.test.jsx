import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import { test, expect } from 'vitest';
import reducer from './reducer';
import App from './App';

const renderWithStore = (store) => {
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
};

test('creating anecdote adds it to the list', async () => {
  const store = createStore(reducer);
  renderWithStore(store);
  const user = userEvent.setup();

  const input = screen.getByRole('textbox');
  const createButton = screen.getByRole('button', { name: /create/i });

  await user.type(input, 'testing create anecdote');
  await user.click(createButton);

  expect(await screen.findByText('testing create anecdote')).toBeDefined();
});

test('voting increases vote count', async () => {
  const store = createStore(reducer);
  renderWithStore(store);
  const user = userEvent.setup();

  // find first anecdote vote button and the votes text
  const voteButtons = screen.getAllByRole('button', { name: /vote/i });
  expect(voteButtons.length).toBeGreaterThan(0);

  const firstVotesText = screen.getAllByText(/has \d+/i)[0];
  const beforeMatch = firstVotesText.textContent.match(/\d+/);
  const before = Number(beforeMatch[0]);

  await user.click(voteButtons[0]);

  const afterMatch = firstVotesText.textContent.match(/\d+/);
  const after = Number(afterMatch[0]);

  expect(after).toBe(before + 1);
});
