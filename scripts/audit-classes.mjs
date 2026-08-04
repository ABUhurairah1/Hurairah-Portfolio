/**
 * Lists every class name the components use that no stylesheet defines.
 *
 * This exists because dropping Bootstrap left utilities behind in the markup:
 * `.text-white` was one of them, and its absence rendered the MENU button
 * black on black. Run it after touching the styling layer.
 *
 *   npm run audit:css
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const walk = (dir, exts) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(join(dir, e.name), exts)
      : exts.some((x) => e.name.endsWith(x))
        ? [join(dir, e.name)]
        : []
  );

const swiper = (p) => readFileSync(join(root, 'node_modules/swiper', p), 'utf8');

const css =
  walk(join(root, 'src'), ['.css'])
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n') +
  swiper('swiper.css') +
  swiper('modules/navigation.css') +
  swiper('modules/pagination.css') +
  swiper('modules/effect-fade.css');

const used = new Set();
const VALID = /^[a-z][a-z0-9-]*$/;

for (const file of walk(join(root, 'src'), ['.tsx'])) {
  const source = readFileSync(file, 'utf8');
  for (const m of source.matchAll(/className\s*=\s*["'`]([^"'`]*)["'`]/g)) {
    for (const c of m[1].split(/\s+/)) if (VALID.test(c)) used.add(c);
  }
  // template literals and ternaries: pull out quoted class-ish runs
  for (const m of source.matchAll(/["'`]([a-z][a-z0-9-]*(?:\s+[a-z][a-z0-9-]*)*)["'`]/g)) {
    for (const c of m[1].split(/\s+/)) if (VALID.test(c) && c.includes('-')) used.add(c);
  }
}

// Applied by libraries at runtime, not authored by us.
const RUNTIME = /^(swiper|lenis)/;

const missing = [...used]
  .filter((c) => !RUNTIME.test(c))
  .filter((c) => !css.includes(`.${c}`))
  .sort();

console.log(`${used.size} classes used, ${missing.length} with no CSS rule.`);
console.log('Most are false positives — ids, icon names, hook selectors. Scan for');
console.log('anything that looks like a layout or colour utility:\n');
console.log(missing.join('\n'));
