const CACHE_NAME = 'vidhisanhita-offline-v3';
const CORE_ASSETS = ['./', './index.html', './manifest.webmanifest', './health.json'];

const GITHUB_PAGES_BASE = 'https://abhishekagrahari307-max.github.io/Laws/';
const GITHUB_REPO_URL = 'https://github.com/abhishekagrahari307-max/Laws';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

function buildFailoverHtml(statusOrReason) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Redirecting to VidhiSanhita GitHub Mirror...</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#070d19; color:#f8fafc; font-family:system-ui,sans-serif; padding:20px; text-align:center; }
    .box { max-width:480px; background:#0f172a; border:1px solid #2dd4bf55; border-radius:20px; padding:28px; box-shadow:0 20px 50px rgba(0,0,0,.5); }
    h1 { font-size:1.35rem; color:#fbbf24; margin:0 0 10px; }
    p { font-size:0.92rem; color:#cbd5e1; line-height:1.55; }
    a { display:inline-block; margin-top:14px; padding:10px 20px; border-radius:12px; background:#0d9488; color:#fff; text-decoration:none; font-weight:700; }
  </style>
</head>
<body>
  <div class="box">
    <h1>⚡ Vercel Server Busy (${statusOrReason}) — Switching to GitHub</h1>
    <p>High user traffic or server issue detected on Vercel. Automatically redirecting you to the VidhiSanhita GitHub backup server...</p>
    <p>अधिक ट्रैफिक या सर्वर समस्या के कारण आपको स्वतः GitHub बैकअप सर्वर पर भेजा जा रहा है...</p>
    <a id="ghLink" href="${GITHUB_REPO_URL}">Open on GitHub Immediately →</a>
  </div>
  <script>
    (async function() {
      let target = "${GITHUB_REPO_URL}";
      try {
        const c = new AbortController();
        setTimeout(() => c.abort(), 1500);
        const r = await fetch("${GITHUB_PAGES_BASE}manifest.webmanifest", { mode: "cors", cache: "no-store", signal: c.signal });
        if (r && r.ok) target = "${GITHUB_PAGES_BASE}?from=sw-failover";
      } catch (e) {}
      document.getElementById("ghLink").href = target;
      setTimeout(() => window.location.replace(target), 1200);
    })();
  </script>
</body>
</html>`;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache live health/failover endpoints
  if (url.pathname.startsWith('/api/') || url.pathname.endsWith('/health.json')) {
    return;
  }

  const isVercelHost = self.location.hostname.endsWith('.vercel.app');

  // Navigation requests: network-first so we immediately detect HTTP 429 / 5xx overload on Vercel
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            return response;
          }
          // If Vercel returns 429 Too Many Requests or 5xx Server Error -> Auto-Redirect to GitHub!
          if (
            isVercelHost &&
            response &&
            (response.status === 429 || response.status >= 500)
          ) {
            return new Response(buildFailoverHtml(`HTTP ${response.status}`), {
              status: 200,
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            });
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          if (isVercelHost) {
            return new Response(buildFailoverHtml('Network Timeout'), {
              status: 200,
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            });
          }
          return caches.match('./index.html');
        })
    );
    return;
  }

  // Static JS/CSS/Asset requests: Cache-first + Vercel network + GitHub Pages CDN rescue fallback!
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then(async (response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            return response;
          }
          // Rescue missing/throttled asset directly from GitHub Pages mirror if available
          if (isVercelHost && (response.status === 429 || response.status >= 500)) {
            const ghAssetUrl = GITHUB_PAGES_BASE + url.pathname.replace(/^\//, '');
            const ghResp = await fetch(ghAssetUrl, { mode: 'cors' });
            if (ghResp && ghResp.ok) return ghResp;
          }
          return response;
        })
        .catch(async () => {
          if (isVercelHost) {
            try {
              const ghAssetUrl = GITHUB_PAGES_BASE + url.pathname.replace(/^\//, '');
              const ghResp = await fetch(ghAssetUrl, { mode: 'cors' });
              if (ghResp && ghResp.ok) return ghResp;
            } catch {
              // Ignore and fall through
            }
          }
          return cached;
        });
    })
  );
});
