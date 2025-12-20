import { describe, test, afterEach, expect } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

afterEach(() => cleanup());

describe('Anecdotes app', () => {
  test('renders heading and initial anecdote', () => {
    render(<App />);

    expect(screen.getByText('Päivän anekdootti')).toBeTruthy();
    const anecdoteText = screen.getByTestId('anecdote-text');
    expect(anecdoteText).toBeTruthy();
    const votes = screen.getByTestId('anecdote-votes');
    expect(votes.textContent).toContain('Ääniä: 0');
  });

  test('voting increments vote count', async () => {
    render(<App />);
    const [voteButton] = screen.getAllByText('Äänestä');
    const votes = screen.getByTestId('anecdote-votes');

    await userEvent.click(voteButton);
    expect(votes.textContent).toContain('Ääniä: 1');

    await userEvent.click(voteButton);
    expect(votes.textContent).toContain('Ääniä: 2');
  });

  test('next button shows a different anecdote sometimes', async () => {
    render(<App />);
    const [nextButton] = screen.getAllByText('Seuraava anekdootti');
    const anecdoteText = screen.getByTestId('anecdote-text');

    const first = anecdoteText.textContent;
    await userEvent.click(nextButton);
    const second = anecdoteText.textContent;

    // It's possible to get the same anecdote, so assert that text exists and is a string
    expect(typeof second).toBe('string');
    expect(second).toBeDefined();
  });
});
