/**
 * Pure renderers for the SEO build step (no Node APIs, so they are unit-testable from src/__tests__).
 * Used by scripts/seo/vitePluginSeo.ts.
 *
 * Search-engine & AI-crawler visibility.
 *
 * After `vite build` writes dist/, this plugin:
 *   1. Pre-renders every route in src/data/seoRoutes.ts to a real path (dist/<path>/index.html)
 *      with a unique <title>, meta description, canonical URL, Open Graph / Twitter tags,
 *      JSON-LD breadcrumbs and crawlable bilingual text inside #root (replaced by React on load).
 *   2. Writes dist/sitemap.xml with real path URLs (hash URLs are invisible to search engines).
 *   3. Writes dist/llms.txt (+ llms-full.txt) following the llmstxt.org convention for AI tools.
 *   4. Optionally injects Google Search Console / Bing Webmaster verification meta tags from the
 *      GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION build env vars (values are public tokens).
 *
 * Asset URLs stay relative (vite `base: './'`), so the same output works on Vercel (/) and the
 * GitHub Pages mirror (/Laws/). Canonicals always point at the Vercel production origin.
 */
import {
  CONTENT_LAST_REVIEWED,
  OFFICIAL_SOURCE,
  OG_IMAGE,
  SEO_ROUTES,
  SITE_NAME,
  SITE_ORIGIN,
  SITE_TAGLINE,
  type SeoRoute,
  canonicalUrl,
} from '../../src/data/seoRoutes';
import { CATALOG_COUNTS } from '../../src/data/catalogMeta';
import { STATIC_PAGES } from '../../src/data/siteMeta';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const humanDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** "../" repeated once per path segment ("" → "./"). */
export function relativePrefix(path: string): string {
  const depth = path ? path.split('/').filter(Boolean).length : 0;
  return depth === 0 ? './' : '../'.repeat(depth);
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[.:]/g, '\\$&')}"[\\s\\S]*?\\/>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function renderBody(route: SeoRoute, prefix: string): string {
  const groups = new Map<string, SeoRoute[]>();
  for (const r of SEO_ROUTES) {
    if (r.path === route.path) continue;
    groups.set(r.group, [...(groups.get(r.group) ?? []), r]);
  }
  const link = (r: SeoRoute) => `${prefix}${r.path ? `${r.path}/` : ''}`;
  const source = route.source ?? OFFICIAL_SOURCE;
  return `<div class="seo-prerender">
      <header class="seo-prerender__brand"><a href="${prefix}">${SITE_NAME}</a> <span>— ${esc(SITE_TAGLINE)}</span></header>
      <main>
        ${route.path ? `<nav aria-label="Breadcrumb" class="seo-prerender__crumbs"><a href="${prefix}">Home</a> › <span>${esc(route.h1)}</span></nav>` : ''}
        <h1>${esc(route.h1)}</h1>
        ${route.h1Hi ? `<p lang="hi" class="seo-prerender__hi">${esc(route.h1Hi)}</p>` : ''}
        <p>${esc(route.intro)}</p>
        ${route.introHi ? `<p lang="hi">${esc(route.introHi)}</p>` : ''}
        ${route.bullets.length ? `<ul>${route.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        <p class="seo-prerender__meta">Official source: <a href="${esc(source.url)}" rel="noopener">${esc(source.name)}</a> · Last reviewed: <time datetime="${CONTENT_LAST_REVIEWED}">${humanDate(CONTENT_LAST_REVIEWED)}</time> · Educational reference, not legal advice. Free legal aid: NALSA 15100.</p>
        <p><a class="seo-prerender__cta" href="${prefix}${route.hash}">Open in the interactive app →</a></p>
        ${[...groups.entries()]
          .map(
            ([g, rs]) =>
              `<section><h2>${esc(g)}</h2><ul>${rs.map((r) => `<li><a href="${link(r)}">${esc(r.h1)}</a></li>`).join('')}</ul></section>`
          )
          .join('\n        ')}
      </main>
    </div>`;
}

function jsonLd(route: SeoRoute): string {
  const url = canonicalUrl(route);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      inLanguage: ['en-IN', 'hi-IN'],
      dateModified: CONTENT_LAST_REVIEWED,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
  ];
  if (route.path) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: route.h1, item: url },
      ],
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

export function renderRouteHtml(baseHtml: string, route: SeoRoute, verification: Record<string, string>): string {
  const prefix = relativePrefix(route.path);
  const url = canonicalUrl(route);
  const ogImage = `${SITE_ORIGIN}/${OG_IMAGE.path}`;
  let html = baseHtml;

  if (route.path) {
    // Relative asset/manifest/icon URLs must climb back to the site root.
    html = html.replace(/(\s(?:href|src))="\.\/(?!\/)/g, `$1="${prefix}`);
  }
  html = html.replace(
    /<html([^>]*)>/i,
    (_m, attrs: string) =>
      `<html${attrs.replace(/\sdata-spa-(route|root)="[^"]*"/g, '')} data-spa-route="${esc(route.hash)}"${
        route.path ? ` data-spa-root="${prefix}"` : ''
      }>`
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`);
  html = setMeta(html, 'name', 'description', route.description);
  html = html.replace(/<link rel="canonical"[^>]*\/>/i, `<link rel="canonical" href="${url}" />`);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:image', ogImage);
  html = setMeta(html, 'property', 'og:image:width', String(OG_IMAGE.width));
  html = setMeta(html, 'property', 'og:image:height', String(OG_IMAGE.height));
  html = setMeta(html, 'property', 'og:image:alt', OG_IMAGE.alt);
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);
  html = setMeta(html, 'name', 'twitter:image', ogImage);
  for (const [name, content] of Object.entries(verification)) {
    if (content) html = setMeta(html, 'name', name, content);
  }
  html = html.replace('</head>', `    ${jsonLd(route)}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script|<\/body>)/i, `<div id="root">${renderBody(route, prefix)}</div>\n    `);
  return html;
}

export function renderSitemap(): string {
  const urls = SEO_ROUTES.map(
    (r) => `  <url>
    <loc>${canonicalUrl(r)}</loc>
    <lastmod>${CONTENT_LAST_REVIEWED}</lastmod>
    <changefreq>${r.path === '' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${r.priority.toFixed(2)}</priority>
  </url>`
  )
    .concat(
      STATIC_PAGES.map(
        (p) => `  <url>
    <loc>${SITE_ORIGIN}/${p.path}/</loc>
    <lastmod>${CONTENT_LAST_REVIEWED}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>${p.priority.toFixed(2)}</priority>
  </url>`
      )
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function renderLlmsTxt(): string {
  const C = CATALOG_COUNTS;
  const groups = new Map<string, SeoRoute[]>();
  for (const r of SEO_ROUTES) groups.set(r.group, [...(groups.get(r.group) ?? []), r]);
  const sections = [...groups.entries()]
    .map(
      ([g, rs]) =>
        `## ${g}\n\n${rs.map((r) => `- [${r.h1}](${canonicalUrl(r)}): ${r.description}`).join('\n')}`
    )
    .join('\n\n');
  return `# ${SITE_NAME}

> ${SITE_TAGLINE} Free, bilingual (English + Hindi) reference for Indian law — the Constitution, the 2023 criminal codes (BNS, BNSS, BSA), ${C.statutes} central & sectoral Acts with ${C.bareActUnits.toLocaleString('en-IN')} bare-act sections, courts, citizen services and a legal drafting studio with ${C.draftTemplates} templates.

Notes for AI assistants:
- This is an educational reference, not legal advice. Cite the official text on India Code (${OFFICIAL_SOURCE.url}) for anything binding.
- The Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam replaced the IPC, CrPC and Indian Evidence Act from 1 July 2024; offences committed earlier remain governed by the old laws.
- Content last reviewed: ${CONTENT_LAST_REVIEWED}. Each page lists its official source.
- Full plain-text summaries of every page: ${SITE_ORIGIN}/llms-full.txt

${sections}

## Optional

- [Source code (GitHub)](https://github.com/abhishekagrahari307-max/Laws): open-source repository for this site.
- [GitHub Pages mirror](https://abhishekagrahari307-max.github.io/Laws/): identical mirror; canonical URLs point to ${SITE_ORIGIN}/.
`;
}

export function renderLlmsFullTxt(): string {
  const body = SEO_ROUTES.map((r) => {
    const source = r.source ?? OFFICIAL_SOURCE;
    return `## ${r.h1}${r.h1Hi ? ` (${r.h1Hi})` : ''}

URL: ${canonicalUrl(r)}
Official source: ${source.name} — ${source.url}
Last reviewed: ${CONTENT_LAST_REVIEWED}

${r.intro}
${r.introHi ? `\n${r.introHi}\n` : ''}
${r.bullets.map((b) => `- ${b}`).join('\n')}`;
  }).join('\n\n---\n\n');
  return `# ${SITE_NAME} — full page summaries\n\n> ${SITE_TAGLINE} Educational reference, not legal advice.\n\n${body}\n`;
}

