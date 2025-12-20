import { describe, test, expect } from 'vitest';
import { calculateBmi } from './bmiCalculator';

describe('calculateBmi', () => {
  test('gives Normal range for 180cm and 74kg', () => {
    expect(calculateBmi(180, 74)).toBe('Normal range');
  });

  test('underweight and obese boundaries', () => {
    expect(calculateBmi(180, 55)).toBe('Underweight');
    expect(calculateBmi(160, 95)).toBe('Obese');
  });
});
