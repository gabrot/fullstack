import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import SentryTestButton from './SentryTestButton';

// Mock Sentry module using Vitest
vi.mock('@sentry/browser', () => ({
  captureException: vi.fn(),
}));

import * as Sentry from '@sentry/browser';

describe('SentryTestButton', () => {
  it('calls Sentry.captureException when clicked', () => {
    const { getByTestId } = render(<SentryTestButton />);
    const btn = getByTestId('sentry-test-button');
    fireEvent.click(btn);
    expect(Sentry.captureException).toHaveBeenCalled();
  });
});
