import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux'
import store from './store'

// Initialize Sentry as early as possible in the app lifecycle 🔧
import * as Sentry from '@sentry/browser';
import { BrowserTracing } from '@sentry/tracing';

Sentry.init({
  // Use Vite env var set at build time (VITE_ prefix required for Vite)
  dsn:
    import.meta.env.VITE_SENTRY_DSN ||
    'https://a724af39fbf07f0e12a86e2e9091ab1c@o4510555235418112.ingest.de.sentry.io/4510555242430544',
  integrations: [new BrowserTracing()],
  // Adjust this sample rate in production as appropriate
  tracesSampleRate: 0.1,
  // Send default PII (IP, user info) if desired
  sendDefaultPii: true,
});

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
