import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect, vi, afterEach } from 'vitest';
import App from './App';

afterEach(() => {
  vi.restoreAllMocks();
  cleanup();
});

// helper to find the most recent input when multiple renders leak
const lastCountryInput = () => {
  const inputs = screen.getAllByRole('textbox', { name: /country/i });
  return inputs[inputs.length - 1];
};

test('shows country info when fetch returns country', async () => {
  const fakeCountry = {
    name: { common: 'Finland' },
    capital: ['Helsinki'],
    population: 5536146,
    flags: { png: 'https://flag.example/finland.png' },
  };

  global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([fakeCountry]) })
  );

  render(<App />);

  await userEvent.type(lastCountryInput(), 'Finland');
  await userEvent.click(screen.getByRole('button', { name: /find/i }));

  expect(await screen.findByText(/Finland/i)).toBeDefined();
  expect(screen.getByText(/capital: Helsinki/i)).toBeDefined();
  expect(screen.getByText(/population: 5536146/i)).toBeDefined();
});

test('shows not found for unknown country or fetch fail', async () => {
  global.fetch = vi.fn(() => Promise.resolve({ ok: false }));

  render(<App />);

  await userEvent.type(lastCountryInput(), 'NoSuchCountry');
  await userEvent.click(screen.getByRole('button', { name: /find/i }));

  expect(await screen.findByText(/not found/i)).toBeDefined();
});
