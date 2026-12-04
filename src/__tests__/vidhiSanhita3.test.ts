import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CATALOG_COUNTS } from '../data/catalogMeta';
import {
  BOTTOM_NAV,
  GET_STARTED_INTENTS,
  PRIMARY_NAV,
  activeGroupId,
  reachableViews,
} from '../data/navigation';
import { SEO_ROUTES, SITE_ORIGIN, canonicalUrl, hashForPath } from '../data/seoRoutes';
import { STATIC_PAGES } from '../data/siteMeta';
import { Navbar } from '../components/Navbar';
import { MobileBottomNav, VidhiAiFab } from '../components/MobileNav';
import type { AppView } from '../types/legal';
import { CITIZEN_HUB_TABS, buildHashRoute, parseHashRoute } from '../utils/router';
import {
  relativePrefix,
  renderLlmsTxt,
  renderRouteHtml,
  renderSitemap,
} from '../../scripts/seo/render';
import indexHtml from '../../index.html?raw';
import vercelJson from '../../vercel.json?raw';
import robotsTxt from '../../public/robots.txt?raw';

// Vitest strips CSS imports (even `?raw`), so read the stylesheet from disk. The specifier is
// built at runtime to keep `tsc` (no @types/node in this project) out of Node's module types.
const fsModule: { readFileSync: (p: URL, enc: 'utf8') => string } = await import(/* @vite-ignore */ ['node', 'fs'].join(':'));
const indexCss = fsModule.readFileSync(new URL('../index.css', import.meta.url), 'utf8');

const ALL_VIEWS: AppView[] = [
  'landing', 'ai-assistant', 'smart-study', 'reader', 'mapper', 'constitution-explorer',
  'railway-parivahan', 'citizen-gov-hub', 'judiciary', 'drafts', 'draft-studio', 'cases',
  'dictionary', 'comparisons', 'maxims', 'flashcards', 'mcq', 'workspace',
];
const DEVANAGARI = /[\u0900-\u097F]/;

describe('3.0 navigation — every button goes somewhere real', () => {
  const allTargets = [
    ...PRIMARY_NAV.flatMap((g) => [...(g.target ? [g.target] : []), ...(g.links ?? []).map((l) => l.target)]),
    ...GET_STARTED_INTENTS.flatMap((i) => (i.target ? [i.target] : [])),
    ...BOTTOM_NAV.map((b) => b.target),
  ];

  it('has the 9 requested top-level items in order', () => {
    expect(PRIMARY_NAV.map((g) => g.en)).toEqual([
      'Home', 'Constitution', 'Indian Laws', 'State Laws', 'Judiciary',
      'Legal Drafting', 'VidhiAI', 'Government Services', 'Resources',
    ]);
  });

  it('every target round-trips through the hash router unchanged', () => {
    for (const t of allTargets) {
      const hash = buildHashRoute(t.view, t.statute ?? 'all', null, t.draftTemplate, t.section);
      const parsed = parseHashRoute(hash);
      expect(parsed.view, hash).toBe(t.view);
      if (t.statute && t.statute !== 'all') expect(parsed.statute, hash).toBe(t.statute);
      if (t.section) expect(parsed.section, hash).toBe(t.section);
      if (t.draftTemplate) expect(parsed.draftTemplate, hash).toBe(t.draftTemplate);
    }
  });

  it('reaches every existing module (no feature lost in the redesign)', () => {
    const reachable = reachableViews();
    for (const v of ALL_VIEWS) expect(reachable.has(v), v).toBe(true);
  });

  it('each group is either a direct link or a mega menu, with bilingual labels', () => {
    for (const g of PRIMARY_NAV) {
      expect(Boolean(g.target) !== Boolean(g.links?.length), g.id).toBe(true);
      expect(g.hi).toMatch(DEVANAGARI);
      for (const l of g.links ?? []) {
        expect(l.en.length, l.id).toBeGreaterThan(2);
        expect(l.hi, l.id).toMatch(DEVANAGARI);
        expect(l.descEn.length, l.id).toBeGreaterThan(5);
        expect(l.descHi, l.id).toMatch(DEVANAGARI);
      }
    }
    for (const i of GET_STARTED_INTENTS) expect(Boolean(i.target) || i.action === 'search').toBe(true);
  });

  it('mega-menu figures are real catalogue counts, never invented', () => {
    const real = new Set<number>(Object.values(CATALOG_COUNTS));
    for (const g of PRIMARY_NAV) for (const s of g.stats ?? []) expect(real.has(s.value), `${g.id}:${s.en}`).toBe(true);
  });

  it('highlights exactly one existing top-level item for every screen', () => {
    const ids = new Set(PRIMARY_NAV.map((g) => g.id));
    for (const v of ALL_VIEWS) expect(ids.has(activeGroupId(v)), v).toBe(true);
    expect(activeGroupId('citizen-gov-hub', 'states')).toBe('state-laws');
    expect(activeGroupId('citizen-gov-hub', 'rights')).toBe('gov-services');
    expect(activeGroupId('reader', undefined, 'constitution')).toBe('constitution');
    expect(activeGroupId('cases')).toBe('judiciary');
  });

  it('hub tabs are deep-linkable and invalid tabs fall back safely', () => {
    for (const tab of CITIZEN_HUB_TABS) {
      expect(parseHashRoute(`#/citizen-gov-hub/${tab}`).section).toBe(tab);
      expect(buildHashRoute('citizen-gov-hub', 'all', null, undefined, tab)).toBe(`#/citizen-gov-hub/${tab}`);
    }
    expect(parseHashRoute('#/citizen-gov-hub/<script>').section).toBeUndefined();
    expect(parseHashRoute('#/citizen-gov-hub').section).toBeUndefined();
  });
});

describe('3.0 header & mobile chrome render (SSR smoke test)', () => {
  const navbarHtml = (lang: 'en' | 'hi' | 'bilingual') =>
    renderToStaticMarkup(
      createElement(Navbar, {
        scrollProgress: 0, lang, onChangeLang: () => {}, userMode: 'student', onUserModeChange: () => {},
        theme: 'dark', onToggleTheme: () => {}, onOpenSearch: () => {}, bookmarksCount: 2,
        currentView: 'judiciary', onNavigateTo: () => {},
      })
    );

  it('renders all nav items, a working Get Started and no dead Login / href="#" links', () => {
    const html = navbarHtml('en');
    for (const g of PRIMARY_NAV) expect(html).toContain(`>${g.en}<`);
    expect(html).toContain('Get Started');
    expect(html).not.toMatch(/href="#"/);
    expect(html).not.toMatch(/>\s*(Log ?in|Sign ?in)\s*</i);
    expect(html).toMatch(/aria-current="page"[^>]*>.*Judiciary/);
    // every <button> declares its type
    expect((html.match(/<button/g) ?? []).length).toBe((html.match(/<button type="button"/g) ?? []).length);
  });

  it('switches nav labels to Hindi', () => {
    const html = navbarHtml('hi');
    expect(html).toContain('न्यायपालिका');
    expect(html).toContain('शुरू करें');
  });

  it('bottom nav + VidhiAI FAB render with touch-sized targets', () => {
    const nav = renderToStaticMarkup(
      createElement(MobileBottomNav, { lang: 'en', currentView: 'draft-studio', moreOpen: false, onNavigateTo: () => {}, onOpenMore: () => {} })
    );
    expect(nav).toContain('lg:hidden');
    expect(nav).toMatch(/data-active="true"[^>]*aria-current="page"/);
    expect(nav).toContain('Drafting');
    const fab = renderToStaticMarkup(createElement(VidhiAiFab, { lang: 'hi', onOpen: () => {} }));
    expect(fab).toContain('vidhi-fab');
    expect(fab).toContain('h-12');
  });
});

describe('3.0 design system', () => {
  it('defines navy/gold/saffron tokens for dark and light themes', () => {
    expect(indexCss).toMatch(/html\[data-theme="dark"\][\s\S]*--bg-primary: #050b1a/);
    expect(indexCss).toMatch(/html\[data-theme="light"\][\s\S]*--text-on-accent/);
    expect(indexCss).toContain('--gold-gradient');
    expect(indexCss).toContain('--saffron-gradient');
  });

  it('uses Inter + Playfair Display with Devanagari fallbacks, self-hosted', () => {
    expect(indexCss).toContain("'Inter Variable'");
    expect(indexCss).toContain("'Playfair Display Variable', 'Noto Serif Devanagari Variable'");
    expect(indexHtml).not.toContain('fonts.googleapis.com');
    expect(vercelJson).not.toContain('fonts.googleapis.com');
  });

  it('turns off 3.0 animations for reduced-motion users', () => {
    const block = indexCss.slice(indexCss.indexOf('@media (prefers-reduced-motion: reduce)'));
    for (const cls of ['.mega-panel', '.overlay-in', '.vidhi-fab', '.btn-3d']) expect(block).toContain(cls);
  });
});

describe('Search & AI visibility (sitemap, llms.txt, Open Graph)', () => {
  it('pre-renders unique, path-based routes for every main screen and every Act', () => {
    const paths = SEO_ROUTES.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(SEO_ROUTES.map((r) => r.title)).size).toBe(SEO_ROUTES.length);
    expect(SEO_ROUTES.length).toBe(18 + CATALOG_COUNTS.statutes);
    for (const r of SEO_ROUTES) {
      expect(r.path, r.path).not.toContain('#');
      expect(parseHashRoute(r.hash).view, r.hash).toBe(r.view);
      expect(hashForPath(`/${r.path}/`)).toBe(r.hash);
      expect(r.description.length, r.path).toBeGreaterThan(50);
      expect(r.description.length, r.path).toBeLessThanOrEqual(300);
    }
  });

  it('sitemap lists real URLs (no #fragments) on the canonical origin', () => {
    const xml = renderSitemap();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    // every pre-rendered route + the static pages in public/ (privacy policy)
    expect(locs.length).toBe(SEO_ROUTES.length + STATIC_PAGES.length);
    for (const u of locs) {
      expect(u.startsWith(`${SITE_ORIGIN}/`)).toBe(true);
      expect(u).not.toContain('#');
    }
    expect(robotsTxt).toContain(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`);
  });

  it('llms.txt follows the llmstxt.org shape and links every page', () => {
    const txt = renderLlmsTxt();
    expect(txt.startsWith('# VidhiSanhita\n\n> ')).toBe(true);
    expect(txt).toContain('not legal advice');
    for (const r of SEO_ROUTES) expect(txt).toContain(`](${canonicalUrl(r)})`);
  });

  it('route pages get their own title, canonical, OG tags, crawlable text and fixed asset paths', () => {
    const base = indexHtml
      .replace('<script type="module" src="/src/main.tsx"></script>', '')
      .replace('</head>', '<script type="module" crossorigin src="./assets/index-abc.js"></script>\n</head>');
    const route = SEO_ROUTES.find((r) => r.path === 'reader/bns')!;
    const html = renderRouteHtml(base, route, { 'google-site-verification': 'tok123', 'msvalidate.01': '' });
    expect(relativePrefix('reader/bns')).toBe('../../');
    expect(html).toContain(`<link rel="canonical" href="${SITE_ORIGIN}/reader/bns/" />`);
    expect(html).toContain(`<meta property="og:url" content="${SITE_ORIGIN}/reader/bns/" />`);
    expect(html).toContain('<meta property="og:image" content="https://vidhisanhita-indian-laws.vercel.app/og-image.jpg" />');
    expect(html).toContain('<meta name="google-site-verification" content="tok123" />');
    expect(html).not.toContain('msvalidate.01');
    expect(html).toContain('src="../../assets/index-abc.js"');
    expect(html).toContain('href="../../manifest.webmanifest"');
    expect(html).not.toMatch(/(href|src)="\.\/(assets|icons|manifest)/);
    expect(html).toContain('data-spa-route="#/reader/bns" data-spa-root="../../"');
    expect(html).toMatch(/<h1>Bharatiya Nyaya Sanhita, 2023<\/h1>/);
    expect(html).toContain('Official source:');
    expect(html).toContain('Last reviewed:');
    expect(html.match(/<title>/g)?.length).toBe(1);
    expect(html.match(/rel="canonical"/g)?.length).toBe(1);
  });

  it('home page keeps root asset paths and does not redirect', () => {
    const home = SEO_ROUTES.find((r) => r.path === '')!;
    const html = renderRouteHtml(indexHtml, home, {});
    expect(html).toContain('href="./manifest.webmanifest"');
    expect(html).not.toContain('data-spa-root');
    expect(html).toContain('<div id="root"><div class="seo-prerender">');
  });

  it('share preview image is a small 1200×630 JPEG (WhatsApp / LinkedIn friendly)', () => {
    expect(indexHtml).toContain('og-image.jpg');
    expect(indexHtml).toContain('<meta property="og:image:width" content="1200" />');
    expect(indexHtml).toContain('<meta property="og:image:height" content="630" />');
    expect(indexHtml).not.toContain('SearchAction');
  });
});
