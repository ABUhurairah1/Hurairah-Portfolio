/**
 * Writes public/sitemap.xml and public/robots.txt from the project data, so
 * adding a project to src/data/projects.ts also adds it to the sitemap.
 * Runs automatically before `vite build`.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

// Vite reads .env itself, but this script runs before it — without this a local
// `npm run build` would emit a sitemap full of example.com. A real environment
// variable (Vercel, CI) still wins over the file.
const envFile = resolve(root, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const siteUrl = (process.env.VITE_SITE_URL ?? 'https://example.com').replace(/\/$/, '');

// Read the slugs straight out of the data module rather than importing it,
// which would drag the whole TypeScript/asset pipeline into a build script.
const source = readFileSync(resolve(root, 'src/data/projects.ts'), 'utf8');
const slugs = [...source.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((m) => m[1]);

if (slugs.length === 0) {
  console.warn('[sitemap] no project slugs found — check the shape of projects.ts');
}

const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: '/', priority: '1.0', changefreq: 'monthly' },
  { loc: '/projects', priority: '0.9', changefreq: 'monthly' },
  { loc: '/services', priority: '0.8', changefreq: 'monthly' },
  { loc: '/about', priority: '0.8', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.8', changefreq: 'monthly' },
  ...slugs.map((slug) => ({
    loc: `/projects/${slug}`,
    priority: '0.7',
    changefreq: 'yearly',
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${siteUrl}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap);
writeFileSync(resolve(root, 'public/robots.txt'), robots);

console.log(`[sitemap] wrote ${urls.length} urls for ${siteUrl}`);
