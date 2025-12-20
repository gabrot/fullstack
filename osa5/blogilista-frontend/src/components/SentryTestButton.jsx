import React from 'react';
import * as Sentry from '@sentry/browser';

const SentryTestButton = () => {
  const sendTestError = () => {
    const err = new Error('Test error from SentryTestButton');
    // Capture the exception explicitly
    Sentry.captureException(err);
    // Also throw to let Sentry (and developer console) capture unhandled exception
    // (wrapped in setTimeout to avoid interrupting UI event handling)
    // Do not throw during automated tests (import.meta.env.TEST is true in Vitest)
    if (!import.meta.env.TEST) {
      setTimeout(() => {
        throw err;
      }, 0);
    }
  };

  return (
    <div style={{ marginTop: '1rem' }}>
      <button onClick={sendTestError} data-testid="sentry-test-button">
        Send test error to Sentry
      </button>
      <small style={{ display: 'block', marginTop: '0.25rem' }}>
        Visible in development only; set <code>VITE_SENTRY_DSN</code> to see the event in Sentry.
      </small>
    </div>
  );
};

export default SentryTestButton;
