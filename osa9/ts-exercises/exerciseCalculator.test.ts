import { describe, test, expect } from 'vitest';
import { calculateExercises } from './exerciseCalculator';

describe('calculateExercises', () => {
  test('example from the exercise', () => {
    const result = calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2);
    expect(result.periodLength).toBe(7);
    expect(result.trainingDays).toBe(5);
    expect(result.success).toBe(false);
    expect(result.rating).toBe(2);
    expect(result.ratingDescription).toBe('not too bad but could be better');
    expect(result.target).toBe(2);
    expect(result.average).toBeCloseTo(1.9285714);
  });

  test('all zeros and high target', () => {
    const res = calculateExercises([0, 0, 0], 1);
    expect(res.success).toBe(false);
    expect(res.rating).toBe(1);
  });
});
