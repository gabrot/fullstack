import { describe, test, expect } from 'vitest';
import reducer from './reducer';

describe('anecdote reducer', () => {
  test('initial state has anecdotes', () => {
    const state = reducer(undefined, { type: 'DO_NOTHING' });
    expect(state).toHaveLength(6);
  });

  test('vote increases votes of correct anecdote', () => {
    const initial = reducer(undefined, { type: 'DO_NOTHING' });
    const target = initial[0];

    const newState = reducer(initial, { type: 'VOTE', data: { id: target.id } });
    const updated = newState.find((a) => a.id === target.id);
    expect(updated.votes).toBe(target.votes + 1);
  });

  test('create adds new anecdote', () => {
    const initial = reducer(undefined, { type: 'DO_NOTHING' });
    const newAnecdote = { content: 'a new one', id: '12345', votes: 0 };
    const newState = reducer(initial, { type: 'CREATE', data: newAnecdote });
    expect(newState).toContainEqual(newAnecdote);
    expect(newState).toHaveLength(initial.length + 1);
  });
});
