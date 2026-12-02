// Server-Side HTTP 307 Redirector from Vercel -> GitHub
// Automatically probes whether GitHub Pages (https://abhishekagrahari307-max.github.io/Laws/)
// is live (HTTP 200); if live, redirects straight to the hosted GitHub Pages app,
// otherwise redirects safely to the live GitHub repository (never 404s).

const GITHUB_PAGES_URL = 'https://abhishekagrahari307-max.github.io/Laws/';
const GITHUB_PAGES_PROBE = 'https://abhishekagrahari307-max.github.io/Laws/manifest.webmanifest';
const GITHUB_REPO_URL = 'https://github.com/abhishekagrahari307-max/Laws';

export default async function handler(req, res) {
  let destination = GITHUB_REPO_URL;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1600);
    const probe = await fetch(GITHUB_PAGES_PROBE, {
      method: 'HEAD',
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (probe && probe.ok) {
      const reason = encodeURIComponent(String(req?.query?.reason || 'vercel-failover'));
      destination = `${GITHUB_PAGES_URL}?source=vercel-redirect&reason=${reason}`;
    }
  } catch {
    destination = GITHUB_REPO_URL;
  }

  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Location', destination);
  return res.status(307).send(`Redirecting to GitHub Mirror: ${destination}`);
}
