/**
 * Vite build plugin — search-engine & AI-crawler visibility.
 * Writes pre-rendered route pages, sitemap.xml, llms.txt and llms-full.txt into dist/ after the
 * bundle is written. All markup comes from ./render.ts; see that file for details.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { SEO_ROUTES } from '../../src/data/seoRoutes';
import { parseAdsConfig, renderAdsTxt } from '../../src/lib/ads';
import { renderLlmsFullTxt, renderLlmsTxt, renderRouteHtml, renderSitemap } from './render';

export function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'vidhisanhita-seo',
    apply: 'build',
    configResolved(c) {
      config = c;
    },
    closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      const indexPath = join(outDir, 'index.html');
      const baseHtml = readFileSync(indexPath, 'utf8');
      const ads = parseAdsConfig(process.env);
      const verification = {
        'google-site-verification': process.env.GOOGLE_SITE_VERIFICATION?.trim() ?? '',
        'msvalidate.01': process.env.BING_SITE_VERIFICATION?.trim() ?? '',
        // AdSense site-ownership check (public publisher ID; only when ads are configured).
        'google-adsense-account': ads.client,
      };
      for (const route of SEO_ROUTES) {
        const html = renderRouteHtml(baseHtml, route, verification);
        if (!route.path) {
          writeFileSync(indexPath, html);
        } else {
          const dir = join(outDir, route.path);
          mkdirSync(dir, { recursive: true });
          writeFileSync(join(dir, 'index.html'), html);
        }
      }
      writeFileSync(join(outDir, 'sitemap.xml'), renderSitemap());
      writeFileSync(join(outDir, 'llms.txt'), renderLlmsTxt());
      writeFileSync(join(outDir, 'llms-full.txt'), renderLlmsFullTxt());
      if (ads.enabled) writeFileSync(join(outDir, 'ads.txt'), renderAdsTxt(ads));
      config.logger.info(
        `[seo] ${SEO_ROUTES.length} pre-rendered routes · sitemap.xml · llms.txt · llms-full.txt` +
          (ads.enabled ? ` · ads.txt (${ads.publisherId})` : ' · ads off (VITE_ADSENSE_CLIENT not set)')
      );
    },
  };
}
