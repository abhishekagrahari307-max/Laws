// Vercel Traffic-Surge, Latency & Server-Health Failover Monitor
// Tracks concurrent/sliding-window request bursts per Edge/Serverless instance
// and supports instant emergency failover via Vercel Env Var FORCE_GITHUB_REDIRECT=true.

const WINDOW_MS = 10_000; // 10-second sliding traffic window
const DEFAULT_MAX_REQ_PER_WINDOW = 150; // Redirect new traffic if single node > 150 checks/10s
const requestTimestamps = [];

const GITHUB_PAGES_URL = 'https://abhishekagrahari307-max.github.io/Laws/';
const GITHUB_REPO_URL = 'https://github.com/abhishekagrahari307-max/Laws';

export default async function handler(req, res) {
  const startHr = Date.now();
  const now = startHr;

  // Prune timestamps older than 10s
  while (requestTimestamps.length > 0 && now - requestTimestamps[0] > WINDOW_MS) {
    requestTimestamps.shift();
  }
  requestTimestamps.push(now);

  const configuredMax = Number(process.env.MAX_SURGE_REQUESTS_10S) || DEFAULT_MAX_REQ_PER_WINDOW;
  const forceEnv =
    process.env.FORCE_GITHUB_REDIRECT === 'true' ||
    process.env.FORCE_GITHUB_REDIRECT === '1';

  const simulateSurge =
    req?.query?.simulate === '1' || req?.query?.simulate === 'surge';

  // Measure event-loop scheduling delay
  const loopStart = Date.now();
  await new Promise((resolve) => setImmediate(resolve));
  const eventLoopLagMs = Date.now() - loopStart;

  // Measure heap memory pressure if available
  let memoryRatio = 0;
  if (typeof process !== 'undefined' && typeof process.memoryUsage === 'function') {
    const mem = process.memoryUsage();
    if (mem.heapTotal > 0) {
      memoryRatio = Number((mem.heapUsed / mem.heapTotal).toFixed(2));
    }
  }

  const currentWindowLoad = requestTimestamps.length;
  const highTraffic = currentWindowLoad > configuredMax;
  const highLag = eventLoopLagMs > 600;
  const overloaded = Boolean(forceEnv || simulateSurge || highTraffic || highLag);

  const reason = forceEnv
    ? 'emergency_env_switch'
    : simulateSurge
    ? 'simulated_traffic_surge'
    : highTraffic
    ? 'high_user_traffic_surge'
    : highLag
    ? 'server_event_loop_overload'
    : 'healthy';

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Failover-Overloaded', overloaded ? '1' : '0');
  res.setHeader('X-Failover-Reason', reason);

  const payload = {
    ok: !overloaded,
    service: 'vidhisanhita-vercel-node',
    overloaded,
    forceRedirect: forceEnv,
    reason,
    metrics: {
      windowRequests10s: currentWindowLoad,
      maxAllowed10s: configuredMax,
      eventLoopLagMs,
      memoryRatio,
      serverTimeMs: Date.now() - startHr,
    },
    githubPagesUrl: GITHUB_PAGES_URL,
    githubRepoUrl: GITHUB_REPO_URL,
    timestamp: new Date().toISOString(),
  };

  if (overloaded) {
    res.setHeader('Retry-After', '30');
    return res.status(429).json(payload);
  }

  return res.status(200).json(payload);
}
