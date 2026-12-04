import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_STATUTES, CATALOG_COUNTS } from '../data/catalogMeta';
import { CONSTITUTION_PARTS, CONSTITUTION_SCHEDULES } from '../data/constitutionData';
import { DRAFT_CATEGORIES, DRAFT_TEMPLATES } from '../data/draftStudio/templates';
import { CLAUSE_LIBRARY } from '../data/draftStudio/clauses';
import { DRAFT_COURTS } from '../data/draftStudio/courts';
import { LAW_REFS } from '../data/draftStudio/lawRefs';
import {
  CONSTITUTION_FACTS,
  DRAFT_CATEGORY_COUNTS,
  DRAFT_CATEGORY_LABELS,
  DRAFT_STUDIO_COUNTS,
  HOME_SECTIONS,
  LAW_CATEGORIES,
  NATIONAL_HELPLINES,
  SERVICE_TILES,
} from '../data/homeData';
import { SITE_INFO_LINKS, STATIC_PAGES } from '../data/siteMeta';
import { LandingView } from '../components/LandingView';
import { AdSlot } from '../components/AdSlot';
import { AD_FREE_VIEWS, AD_PLACEMENT_NAMES, hasAdSlot, parseAdsConfig, renderAdsTxt, viewAllowsAds } from '../lib/ads';
import { clearHandoff, peekHandoff, setHandoff, takeHandoff } from '../utils/intentHandoff';
import { CITIZEN_HUB_TABS, buildHashRoute, parseHashRoute } from '../utils/router';
import { renderSitemap } from '../../scripts/seo/render';
import vercelJson from '../../vercel.json?raw';
import privacyHtml from '../../public/privacy/index.html?raw';
import aboutHtml from '../../public/about/index.html?raw';
import contactHtml from '../../public/contact/index.html?raw';
import disclaimerHtml from '../../public/disclaimer/index.html?raw';
import constitutionViewSrc from '../components/ConstitutionExplorerView.tsx?raw';

const landing = (lang: 'en' | 'hi' | 'bilingual', userMode: 'student' | 'citizen' = 'student') =>
  renderToStaticMarkup(
    createElement(LandingView, {
      lang,
      userMode,
      onNavigate: () => {},
      onOpenSearch: () => {},
      studiedIds: [],
      masteredFlashcards: [],
      bookmarksCount: 0,
    })
  );

describe('3.0 homepage — 10 sections, real data only', () => {
  it('renders all 10 sections in order with one h1 and numbered headings', () => {
    const html = landing('en');
    expect(HOME_SECTIONS).toHaveLength(10);
    let last = -1;
    for (const s of HOME_SECTIONS) {
      const at = html.indexOf(`id="${s.id}"`);
      expect(at, s.id).toBeGreaterThan(last);
      last = at;
    }
    expect((html.match(/<h1/g) ?? []).length).toBe(1);
    expect(html).toContain('India’s Next-Generation');
    expect(html).toContain('One Nation. One Legal Knowledge Platform.');
    for (const label of ['Explore Indian Laws', 'AI Legal Assistant', 'Legal Drafting Studio']) expect(html).toContain(label);
  });

  it('has no dead links or untyped buttons', () => {
    for (const lang of ['en', 'hi', 'bilingual'] as const) {
      const html = landing(lang, lang === 'hi' ? 'citizen' : 'student');
      expect(html).not.toMatch(/href="#"/);
      expect(html).not.toMatch(/href=""/);
      const buttons = (html.match(/<button/g) ?? []).length;
      const typed = (html.match(/<button type="(button|submit)"/g) ?? []).length;
      expect(typed).toBe(buttons);
    }
  });

  it('switches fully to Hindi and shows both languages in bilingual mode', () => {
    const hi = landing('hi');
    expect(hi).toContain('एक राष्ट्र। एक विधिक ज्ञान मंच।');
    expect(hi).toContain('भारतीय कानून देखें');
    expect(hi).not.toContain('Explore Indian Laws');
    const bi = landing('bilingual');
    expect(bi).toContain('One Nation. One Legal Knowledge Platform.');
    expect(bi).toContain('एक राष्ट्र। एक विधिक ज्ञान मंच।');
  });

  it('every legal section names an official source and a last-updated date', () => {
    const html = landing('en');
    const sourceLines = (html.match(/Official source:/g) ?? []).length;
    expect(sourceLines).toBeGreaterThanOrEqual(3);
    expect(html).toMatch(/<time dateTime="\d{4}-\d{2}-\d{2}"/i);
  });

  it('shows no ad units when AdSense is not configured', () => {
    expect(landing('en')).not.toContain('adsbygoogle');
  });
});

describe('homepage figures match the underlying data', () => {
  it('drafting-studio counts per category are the real template counts', () => {
    for (const c of DRAFT_CATEGORIES) {
      expect(DRAFT_CATEGORY_COUNTS[c.id], c.id).toBe(DRAFT_TEMPLATES.filter((t) => t.category === c.id).length);
    }
    expect(DRAFT_CATEGORY_LABELS.map((c) => [c.id, c.en, c.hi])).toEqual(DRAFT_CATEGORIES.map((c) => [c.id, c.en, c.hi]));
    expect(Object.values(DRAFT_CATEGORY_COUNTS).reduce((a, b) => a + b, 0)).toBe(CATALOG_COUNTS.draftTemplates);
    expect(DRAFT_STUDIO_COUNTS.upTemplates).toBe(DRAFT_TEMPLATES.filter((t) => t.state === 'UP').length);
    expect(DRAFT_STUDIO_COUNTS.otherStateTemplates).toBe(DRAFT_TEMPLATES.filter((t) => t.state && t.state !== 'UP').length);
    expect(DRAFT_STUDIO_COUNTS.clauses).toBe(CLAUSE_LIBRARY.length);
    expect(DRAFT_STUDIO_COUNTS.courts).toBe(DRAFT_COURTS.length);
    expect(DRAFT_STUDIO_COUNTS.lawRefs).toBe(LAW_REFS.length);
  });

  it('constitution figures: 395 original articles, 22 → 25 Parts, 8 → 12 Schedules', () => {
    expect(CONSTITUTION_FACTS.originalArticles).toBe(395);
    expect(CONSTITUTION_FACTS.originalParts).toBe(22);
    expect(CONSTITUTION_PARTS).toHaveLength(25);
    expect(CONSTITUTION_PARTS.some((p) => p.partNumber === 'Part VII')).toBe(false);
    expect(CONSTITUTION_SCHEDULES).toHaveLength(12);
  });

  it('constitution deep links use tabs that exist in the explorer', () => {
    for (const tab of ['preamble', 'articles-json', 'parts', 'schedules', 'amendments']) {
      expect(constitutionViewSrc).toContain(`'${tab}'`);
    }
  });

  it('has the 10 requested law categories, each pointing at real Acts and valid routes', () => {
    expect(LAW_CATEGORIES.map((c) => c.id)).toEqual([
      'criminal', 'civil', 'corporate', 'tax', 'property', 'cyber', 'family', 'labour', 'education', 'environmental',
    ]);
    const ids = new Set(ALL_STATUTES.map((s) => s.id));
    for (const c of LAW_CATEGORIES) {
      expect(c.statutes.length, c.id).toBeGreaterThan(0);
      for (const s of c.statutes) expect(ids.has(s), `${c.id} → ${s}`).toBe(true);
      const hash = buildHashRoute(c.primary.view, c.primary.statute ?? 'all');
      expect(parseHashRoute(hash).view).toBe(c.primary.view);
      if (c.draftCategory) expect(DRAFT_CATEGORIES.some((d) => d.id === c.draftCategory)).toBe(true);
      expect(c.hi).toMatch(/[\u0900-\u097F]/);
    }
  });

  it('criminal key points use the verified IPC/CrPC/IEA → 2023 mappings', () => {
    const crim = LAW_CATEGORIES.find((c) => c.id === 'criminal')!;
    expect(crim.keyPointsEn).toEqual(['IPC 302 → BNS 103', 'CrPC 154 → BNSS 173', 'IEA 65B → BSA 63']);
  });

  it('service tiles open real Citizen Hub tabs; helplines are tap-to-call numbers', () => {
    for (const t of SERVICE_TILES) expect(CITIZEN_HUB_TABS).toContain(t.section);
    for (const h of NATIONAL_HELPLINES) expect(h.number).toMatch(/^\d{3,5}$/);
    expect(landing('en')).toContain('href="tel:15100"');
  });
});

describe('Google AdSense — off until configured, policy-safe when on', () => {
  it('parses the publisher ID and slot IDs strictly', () => {
    expect(parseAdsConfig({}).enabled).toBe(false);
    expect(parseAdsConfig({ VITE_ADSENSE_CLIENT: 'pub-123' }).enabled).toBe(false);
    expect(parseAdsConfig({ VITE_ADSENSE_CLIENT: 'ca-pub-12<script>' }).enabled).toBe(false);
    const cfg = parseAdsConfig({ VITE_ADSENSE_CLIENT: ' ca-pub-1234567890123456 ', VITE_ADSENSE_SLOT_HOME: '1234567890', VITE_ADSENSE_SLOT_CONTENT: 'abc' });
    expect(cfg).toMatchObject({ enabled: true, client: 'ca-pub-1234567890123456', publisherId: 'pub-1234567890123456', slots: { home: '1234567890' } });
    expect(cfg.slots.content).toBeUndefined();
  });

  it('writes a valid ads.txt line only when enabled', () => {
    expect(renderAdsTxt(parseAdsConfig({}))).toBe('');
    expect(renderAdsTxt(parseAdsConfig({ VITE_ADSENSE_CLIENT: 'ca-pub-1234567890123456' }))).toBe(
      'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n'
    );
  });

  it('ad slot renders nothing without a slot ID and a labelled unit with one', () => {
    const off = renderToStaticMarkup(createElement(AdSlot, { placement: 'home', lang: 'en', config: parseAdsConfig({}) }));
    expect(off).toBe('');
    const clientOnly = parseAdsConfig({ VITE_ADSENSE_CLIENT: 'ca-pub-1234567890123456' });
    expect(renderToStaticMarkup(createElement(AdSlot, { placement: 'home', lang: 'en', config: clientOnly }))).toBe('');
    const on = parseAdsConfig({ VITE_ADSENSE_CLIENT: 'ca-pub-1234567890123456', VITE_ADSENSE_SLOT_HOME: '9876543210' });
    const html = renderToStaticMarkup(createElement(AdSlot, { placement: 'home', lang: 'bilingual', config: on }));
    expect(html).toContain('Advertisement · विज्ञापन');
    expect(html).toContain('data-ad-client="ca-pub-1234567890123456"');
    expect(html).toContain('data-ad-slot="9876543210"');
  });

  it('keeps ads out of working tools and personal data screens', () => {
    for (const v of ['draft-studio', 'drafts', 'ai-assistant', 'workspace', 'mcq', 'flashcards'] as const) {
      expect(AD_FREE_VIEWS.has(v)).toBe(true);
      expect(viewAllowsAds(v)).toBe(false);
    }
    expect(viewAllowsAds('reader')).toBe(true);
  });

  it('CSP allows the AdSense script and frames, and still blocks framing of the site', () => {
    const csp = JSON.parse(vercelJson).headers.flatMap((h: { headers: { key: string; value: string }[] }) => h.headers)
      .find((h: { key: string }) => h.key === 'Content-Security-Policy').value as string;
    expect(csp).toMatch(/script-src [^;]*https:\/\/pagead2\.googlesyndication\.com/);
    expect(csp).toMatch(/frame-src [^;]*googlesyndication\.com/);
    expect(csp).toMatch(/frame-src [^;]*doubleclick\.net/);
    expect(csp).toContain("frame-ancestors 'none'");
  });

  it('publishes a privacy policy with the disclosures AdSense requires, listed in the sitemap', () => {
    expect(privacyHtml).toContain('Third-party vendors, including Google, use cookies');
    expect(privacyHtml).toContain('adssettings.google.com');
    expect(privacyHtml).toContain('policies.google.com/technologies/partner-sites');
    expect(privacyHtml).toMatch(/lang="hi"/);
    expect(STATIC_PAGES.map((p) => p.path)).toContain('privacy');
    expect(renderSitemap()).toContain('/privacy/</loc>');
  });
});

describe('screen-to-screen hand-off', () => {
  it('stores, peeks and clears one-shot intents in sessionStorage', () => {
    const mem = new Map<string, string>();
    const fake = {
      getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    };
    const g = globalThis as unknown as { window?: { sessionStorage: typeof fake } };
    const had = 'window' in g;
    const prev = g.window;
    g.window = { sessionStorage: fake };
    try {
      setHandoff('draft-category', 'tax');
      expect(peekHandoff('draft-category')).toBe('tax');
      expect(peekHandoff('draft-category')).toBe('tax');
      clearHandoff('draft-category');
      expect(peekHandoff('draft-category')).toBeNull();
      setHandoff('ai-prompt', 'x'.repeat(900));
      expect(takeHandoff('ai-prompt')).toHaveLength(500);
      expect(takeHandoff('ai-prompt')).toBeNull();
    } finally {
      if (had) g.window = prev;
      else delete g.window;
    }
  });
});

describe('CommerceHelper_Sidebar / CommerceHelper_Footer ad units', () => {
  const env = {
    VITE_ADSENSE_CLIENT: 'ca-pub-1234567890123456',
    VITE_ADSENSE_SLOT_SIDEBAR: '1111111111',
    VITE_ADSENSE_SLOT_FOOTER: '2222222222',
  };

  it('reads the sidebar and footer slot IDs and names the units as in AdSense', () => {
    const cfg = parseAdsConfig(env);
    expect(cfg.slots).toEqual({ sidebar: '1111111111', footer: '2222222222' });
    expect(hasAdSlot('sidebar', cfg)).toBe(true);
    expect(hasAdSlot('home', cfg)).toBe(false);
    expect(AD_PLACEMENT_NAMES.sidebar).toBe('CommerceHelper_Sidebar');
    expect(AD_PLACEMENT_NAMES.footer).toBe('CommerceHelper_Footer');
    for (const placement of ['sidebar', 'footer'] as const) {
      const html = renderToStaticMarkup(createElement(AdSlot, { placement, lang: 'en', config: cfg }));
      expect(html).toContain(`data-ad-placement="${AD_PLACEMENT_NAMES[placement]}"`);
      expect(html).toContain(`ad-slot--${placement}`);
      expect(html).toContain('>Advertisement<');
    }
  });

  it('accepts VITE_ADS_CLIENT_ID as an alias and VITE_ADS_ENABLED=false as a kill switch', () => {
    expect(parseAdsConfig({ VITE_ADS_CLIENT_ID: 'ca-pub-1234567890123456' }).enabled).toBe(true);
    expect(parseAdsConfig({ ...env, VITE_ADS_ENABLED: 'false' }).enabled).toBe(false);
    expect(parseAdsConfig({ ...env, VITE_ADS_ENABLED: 'true' }).enabled).toBe(true);
    expect(hasAdSlot('sidebar', parseAdsConfig({}))).toBe(false);
  });
});

describe('AdSense site pages: About, Contact, Privacy, Disclaimer', () => {
  const pages = { about: aboutHtml, contact: contactHtml, privacy: privacyHtml, disclaimer: disclaimerHtml };

  it('every page is listed in the sitemap, linked from the footer, and has a canonical URL', () => {
    const xml = renderSitemap();
    for (const [slug, html] of Object.entries(pages)) {
      expect(STATIC_PAGES.map((p) => p.path)).toContain(slug);
      expect(SITE_INFO_LINKS.map((l) => l.href)).toContain(`${slug}/`);
      expect(xml).toContain(`/${slug}/</loc>`);
      expect(html).toContain(`<link rel="canonical" href="https://vidhisanhita-indian-laws.vercel.app/${slug}/" />`);
      expect(html).toMatch(/<time datetime="\d{4}-\d{2}-\d{2}">/);
      expect(html).toMatch(/lang="hi"/);
      // each page links to the other three
      for (const other of Object.keys(pages)) expect(html).toContain(`href="../${other}/"`);
      expect(html).not.toMatch(/href="#"|href=""/);
    }
  });

  it('pages state only what is true about the site (no accounts, independent, not legal advice)', () => {
    expect(privacyHtml).toContain('works without an account');
    expect(privacyHtml).not.toMatch(/when you (voluntarily )?create an account/i);
    expect(aboutHtml).toContain('not</strong> a Government of India website');
    expect(disclaimerHtml).toContain('not legal advice');
    expect(disclaimerHtml).toContain('1 July 2024');
    expect(disclaimerHtml).toContain('Bar Council of India Rules');
    expect(contactHtml).toContain('github.com/abhishekagrahari307-max/Laws/issues/new');
    expect(contactHtml).toContain('Uttar Pradesh, India');
    for (const html of Object.values(pages)) expect(html).not.toMatch(/CA Gurukul|ICAI/);
  });

  it('old-style URLs redirect to the real pages on Vercel', () => {
    const redirects = JSON.parse(vercelJson).redirects as { source: string; destination: string; permanent: boolean }[];
    const map = Object.fromEntries(redirects.map((r) => [r.source, r.destination]));
    expect(map['/privacy-policy']).toBe('/privacy/');
    expect(map['/about-us']).toBe('/about/');
    expect(map['/contact-us']).toBe('/contact/');
    expect(redirects.every((r) => r.permanent)).toBe(true);
  });
});
