import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { StudyProvider } from './context/StudyContext';
import './index.css';
import { hasAuthCodeInUrl } from './lib/supabaseConfig';
import { CLOUD_SYNC_ENABLED } from './lib/featureFlags';

// Pre-rendered SEO pages (e.g. /reader/bns/) open the matching hash route at the site root.
// The build stamps <html data-spa-route="#/reader/bns" data-spa-root="../../">.
{
  const { spaRoute, spaRoot } = document.documentElement.dataset;
  if (spaRoute && spaRoot && !window.location.hash) {
    const root = new URL(spaRoot, window.location.href);
    window.history.replaceState(null, '', `${root.pathname}${window.location.search}${spaRoute}`);
  }
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    // Resolve against this bundle (dist/assets/…) so the worker always lives at the site root,
    // whichever pre-rendered page the visitor landed on.
    navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {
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
