import { afterEach, describe, expect, it, vi } from 'vitest';
import { sanitizeOnlineHits, searchOnline, stripHighlight } from '../utils/onlineSearch';
import { CLOUD_SYNC_ENABLED, ONLINE_SEARCH_ENABLED } from '../lib/featureFlags';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabaseConfig';
import workspaceSrc from '../components/WorkspaceView.tsx?raw';
import mainSrc from '../main.tsx?raw';

const row = (over: Record<string, unknown> = {}) => ({
  kind: 'draft_template',
  ref_id: 'anticipatory-bail',
  title_en: 'Anticipatory Bail Application',
  title_hi: 'अग्रिम जमानत आवेदन',
  snippet: 'Application for <b>anticipatory</b> bail under BNSS',
  route: '#/draft-studio',
  url: 'https://indiacode.nic.in/',
  rank: 0.5,
  ...over,
});

describe('Online search (public vidhi_search RPC)', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('feature flags: sign-in parked, online search live', () => {
    expect(CLOUD_SYNC_ENABLED).toBe(false);
    expect(ONLINE_SEARCH_ENABLED).toBe(true);
    expect(workspaceSrc).toContain('{CLOUD_SYNC_ENABLED && <CloudSyncPanel');
    expect(mainSrc).toContain('CLOUD_SYNC_ENABLED && hasAuthCodeInUrl()');
  });

  it('strips ts_headline markup to plain text', () => {
    expect(stripHighlight('a <b>bail</b>  <img src=x onerror=alert(1)> b')).toBe('a bail b');
  });

  it('keeps only known kinds, internal hash routes and https links', () => {
    const hits = sanitizeOnlineHits([
      row(),
      row({ kind: 'evil' }),
      row({ route: 'javascript:alert(1)' }),
      row({ route: 'https://evil.example/#/x' }),
      row({ route: '#/reader/bns/bns-sec-318', ref_id: 'p' }),
      row({ url: 'javascript:alert(1)', ref_id: 'u' }),
      row({ title_en: '' }),
      null,
      'junk',
    ]);
    expect(hits.map((h) => h.refId)).toEqual(['anticipatory-bail', 'p', 'u']);
    expect(hits[0].snippet).toBe('Application for anticipatory bail under BNSS');
    expect(hits[2].url).toBeNull();
    expect(sanitizeOnlineHits({ not: 'array' })).toEqual([]);
  });

  it('calls the RPC with only the publishable key and caches results', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify([row()]), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const a = await searchOnline('  anticipatory   bail ');
    const b = await searchOnline('Anticipatory bail');
    expect(a).toHaveLength(1);
    expect(b).toEqual(a);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`${SUPABASE_URL}/rest/v1/rpc/vidhi_search`);
    const headers = init.headers as Record<string, string>;
    expect(headers.apikey).toBe(SUPABASE_PUBLISHABLE_KEY);
    expect(headers.Authorization).toBeUndefined();
    expect(JSON.parse(String(init.body))).toEqual({ q: 'anticipatory bail', max_results: 12 });
    expect(init.credentials).toBe('omit');
  });

  it('fails silently (offline / HTTP error / network error / too short)', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('nope', { status: 500 })));
    expect(await searchOnline('court fee xyz')).toEqual([]);
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('network'))));
    expect(await searchOnline('stamp duty xyz')).toEqual([]);
    expect(await searchOnline('a')).toEqual([]);
  });
});
