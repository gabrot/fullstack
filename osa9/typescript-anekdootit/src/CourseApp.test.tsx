import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import CourseApp from './CourseApp';

describe('CourseApp', () => {
  test('renders course and totals', () => {
    render(<CourseApp />);
    expect(screen.getByText('Half Stack application development')).toBeTruthy();
    expect(screen.getByText(/Number of exercises/)).toBeTruthy();
    expect(screen.getByText(/Fundamentals/)).toBeTruthy();
    expect(screen.getByText(/Backend development/)).toBeTruthy();
  });
});
