/**
 * Optional post-build step: renders each static route to its own HTML file so
 * crawlers that do not execute JavaScript still see real content.
 *
 * SPA routing means `/projects/future` is served by index.html and filled in by
 * React; this walks the built site in a headless browser and snapshots the
 * resulting DOM to `dist/projects/future/index.html`. Hosts serve those files
 * directly, and React hydrates over them on load.
 *
 *   npm run build && npm run prerender
 */
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, '../dist');
const PORT = 4178;

const source = readFileSync(resolve(here, '../src/data/projects.ts'), 'utf8');
const slugs = [...source.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((m) => m[1]);
const routes = ['/', '/projects', ...slugs.map((s) => `/projects/${s}`)];

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

// The pristine shell, captured before anything is written back into dist.
// Serving `dist/index.html` from disk instead would hand later routes the
// snapshot of `/` — they would then carry the home page's <title> and
// canonical link alongside their own.
const shell = readFileSync(join(dist, 'index.html'));

// Snapshots are taken *after* the preloader has removed itself, so the node is
// missing from `page.content()`. Lift it out of the shell and splice it back in
// below, otherwise every prerendered page ships without a preloader.
const preloaderNode = shell.toString().match(/<div id="preloader"[\s\S]*?\n {4}<\/div>/)?.[0];
if (!preloaderNode) throw new Error('prerender: could not find #preloader in the built shell');

// Static server with SPA fallback, mirroring how the site will be hosted.
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const filePath = join(dist, decodeURIComponent(url.pathname));
  const isHtmlRoute = extname(filePath) === '' || extname(filePath) === '.html';

  if (!isHtmlRoute) {
    try {
      const body = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] ?? 'application/octet-stream' });
      res.end(body);
      return;
    } catch {
      res.writeHead(404);
      res.end();
      return;
    }
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(shell);
});

await new Promise((r) => server.listen(PORT, r));

const browser = await chromium.launch({ channel: 'chrome' });
let count = 0;

for (const route of routes) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle' });
  // Let the preloader clear and the first reveal pass settle.
  await page
    .waitForFunction(() => !document.querySelector('.preloader'), null, { timeout: 15000 })
    .catch(() => {});
  await page.waitForTimeout(600);

  const snapshot = await page.content();
  const html = snapshot.replace(/<body([^>]*)>/, `<body$1>\n${preloaderNode}`);
  if (html === snapshot) throw new Error(`prerender: no <body> to restore #preloader into (${route})`);
  const outDir = route === '/' ? dist : join(dist, route);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'index.html'), html);
  await page.close();
  count += 1;
  console.log(`[prerender] ${route}`);
}

await browser.close();
server.close();
console.log(`[prerender] wrote ${count} pages`);
