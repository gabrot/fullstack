import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders course name and totals', () => {
  render(<App />);
  // Header
  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(
    /Half Stack -sovelluskehitys/i
  );
  // Parts
  expect(screen.getByText(/Reactin perusteet 10/i)).toBeTruthy();
  expect(screen.getByText(/Tiedonvälitys propseilla 7/i)).toBeTruthy();
  expect(screen.getByText(/Komponenttien tila 14/i)).toBeTruthy();
  // Total
  expect(screen.getByText(/Yhteensä 31 tehtävää/i)).toBeTruthy();
});
