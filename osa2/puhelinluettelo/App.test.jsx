import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import personService from './services/persons';
import React from 'react';
import { vi, test, beforeEach, expect } from 'vitest';

vi.mock('./services/persons');

test('renders initial persons from server', async () => {
  personService.getAll.mockResolvedValue([
    { id: 1, name: 'Arto Hellas', number: '040-123456' },
    { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' },
  ]);

  render(<App />);

  await waitFor(() => expect(screen.getByText('Arto Hellas 040-123456')).toBeDefined());
  expect(screen.getByText('Ada Lovelace 39-44-5323523')).toBeDefined();
});
