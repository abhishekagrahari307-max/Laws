import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { StudyProvider } from './context/StudyContext';
import './index.css';
import { hasAuthCodeInUrl } from './lib/supabaseConfig';
import { CLOUD_SYNC_ENABLED } from './lib/featureFlags';

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Progressive enhancement for offline PWA caching
    });
  });
}

// Optional Cloud Sync: finish a magic-link sign-in without loading the SDK otherwise.
if (CLOUD_SYNC_ENABLED && hasAuthCodeInUrl()) {
  import('./lib/cloudSync')
    .then((m) => m.completeAuthRedirect())
    .catch(() => {
      /* offline or blocked — the app keeps working locally */
    });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StudyProvider>
      <App />
    </StudyProvider>
  </React.StrictMode>
);
