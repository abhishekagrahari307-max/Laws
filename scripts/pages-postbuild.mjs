#!/usr/bin/env node
/**
 * GitHub Pages post-build step (run after `npm run build`).
 *
 * GitHub Pages serves the app from a sub-path (https://<user>.github.io/<repo>/) and
 * cannot send custom HTTP headers. This script adapts `dist/` for that host:
 *   1. 404.html "Home" link → the repo sub-path instead of the domain root.
 *   2. Injects the same Content-Security-Policy as vercel.json as a <meta> tag
 *      (minus directives that browsers ignore in <meta>, e.g. frame-ancestors).
 *   3. Adds .nojekyll so files/folders starting with "_" are served as-is.
 *
 *   4. With --out=<dir> (e.g. --out=docs) copies the adapted build there. GitHub Pages
 *      "Deploy from a branch" serves `main:/docs`, so `npm run build:pages` + commit
 *      publishes the site without needing an Actions workflow.
 *
 * Usage: node scripts/pages-postbuild.mjs [--out=docs] [basePath]
 *        basePath default: /<repo-name>/ from GITHUB_REPOSITORY, else /Laws/
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found — run `npm run build` first.');
  process.exit(1);
}

const args = process.argv.slice(2);
const outArg = args.find((a) => a.startsWith('--out='));
const outDir = outArg ? outArg.slice('--out='.length) : '';
const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || 'Laws';
let base = args.find((a) => !a.startsWith('--')) || `/${repo}/`;
if (!base.startsWith('/')) base = `/${base}`;
if (!base.endsWith('/')) base = `${base}/`;

// 1. 404 page home link
const notFound = join(dist, '404.html');
if (existsSync(notFound)) {
  const html = readFileSync(notFound, 'utf8').replace(/href="\/"/g, `href="${base}"`);
  writeFileSync(notFound, html);
}

// 2. CSP meta (mirrors vercel.json so both hosts enforce the same policy)
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const csp = (vercel.headers || [])
  .flatMap((h) => h.headers || [])
  .find((h) => h.key.toLowerCase() === 'content-security-policy')?.value;
if (csp) {
  const metaCsp = csp
    .split(';')
    .map((d) => d.trim())
    .filter((d) => d && !/^(frame-ancestors|report-uri|report-to|sandbox)\b/i.test(d))
    .join('; ');
  // Apply to the app shell and every pre-rendered SEO page (dist/<route>/index.html).
  const htmlFiles = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'assets' && entry.name !== 'icons') walk(p);
      } else if (entry.name === 'index.html') {
        htmlFiles.push(p);
      }
    }
  };
  walk(dist);
  for (const indexPath of htmlFiles) {
    let index = readFileSync(indexPath, 'utf8');
    if (!index.includes('http-equiv="Content-Security-Policy"')) {
      index = index.replace(/<meta charset="UTF-8"\s*\/?>/i, (m) => `${m}\n    <meta http-equiv="Content-Security-Policy" content="${metaCsp};" />`);
      writeFileSync(indexPath, index);
    }
  }
  console.log(`CSP meta applied to ${htmlFiles.length} HTML page(s).`);
}

// 3. Disable Jekyll processing
writeFileSync(join(dist, '.nojekyll'), '');

// 4. Optional copy to a publish folder (e.g. docs/ for "Deploy from a branch")
if (outDir) {
  if (['.', '/', 'src', 'public', 'dist'].includes(outDir.replace(/\/+$/, ''))) {
    console.error(`Refusing to publish into "${outDir}".`);
    process.exit(1);
  }
  rmSync(outDir, { recursive: true, force: true });
  cpSync(dist, outDir, { recursive: true });
}

console.log(`GitHub Pages post-build done (base ${base}${outDir ? `, copied to ${outDir}/` : ''}).`);
