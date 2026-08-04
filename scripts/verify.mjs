/**
 * End-to-end verification against a running dev/preview server.
 *   node verify.mjs http://localhost:5199
 *
 * Covers the interaction checklist: accent persistence, mobile menu, tabs,
 * accordion, counters, carousels, contact validation, routing, reduced motion,
 * and 320px horizontal overflow.
 */
import { chromium } from 'playwright-core';

const BASE = process.argv[2] || 'http://localhost:5199';

// Content-dependent expectations. Update these together with the data files:
// STAT_VALUES mirrors `stats` in src/data/testimonials.ts, the rest point at
// entries in src/data/projects.ts.
const STAT_VALUES = '7,4,2';
const FILTER_CATEGORY = 'AI Systems';
const SEARCH_TERM = 'micro';
const SAMPLE_SLUG = 'gioconda-ai';

const results = [];
const check = (name, pass, detail = '') => {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`);
};

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--autoplay-policy=no-user-gesture-required'],
});

async function newPage(opts = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, ...opts });
  page.on('pageerror', (e) => check('no page errors', false, e.message.slice(0, 120)));
  return page;
}

async function ready(page) {
  await page
    .waitForFunction(() => !document.querySelector('.preloader'), null, { timeout: 20000 })
    .catch(() => {});
  await page.waitForTimeout(600);
}

// ---------- accent colour ----------
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);

  // The gear spins forever (`animation: spin 10s infinite`), so it never
  // settles for Playwright's stability check.
  await page.click('.btn-setting-color', { force: true });
  await page.waitForTimeout(400);
  const swatches = await page.$$('.settings-color .choose-item');
  check('colour panel renders 8 swatches', swatches.length === 8, `got ${swatches.length}`);

  const labelled = await page.$$eval('.settings-color .choose-item', (els) =>
    els.every((e) => e.getAttribute('aria-label') && e.hasAttribute('aria-pressed'))
  );
  check('swatches have aria-label + aria-pressed', labelled);

  await swatches[5].click();
  await page.waitForTimeout(300);
  const applied = await page.evaluate(() =>
    document.documentElement.getAttribute('data-color-primary')
  );
  check('accent applies to <html>', applied === 'color-primary-6', applied);

  await page.reload({ waitUntil: 'networkidle' });
  await ready(page);
  const persisted = await page.evaluate(() =>
    document.documentElement.getAttribute('data-color-primary')
  );
  check('accent persists across reload', persisted === 'color-primary-6', persisted);
  await page.close();
}

// ---------- mobile menu ----------
{
  const page = await newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);

  await page.click('.open-mb-menu');
  await page.waitForTimeout(500);
  check('menu opens', await page.isVisible('.offcanvas-menu.show'));
  check(
    'trigger reports aria-expanded',
    (await page.getAttribute('.open-mb-menu', 'aria-expanded')) === 'true'
  );
  const locked = await page.evaluate(() => getComputedStyle(document.body).overflow);
  check('body scroll is locked', locked === 'hidden', locked);

  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  check('Escape closes the menu', !(await page.isVisible('.offcanvas-menu.show')));
  const unlocked = await page.evaluate(() => getComputedStyle(document.body).overflow);
  check('body scroll is released', unlocked !== 'hidden', unlocked);
  await page.close();
}

// ---------- pricing tabs + FAQ accordion ----------
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);

  await page.$eval('.section-pricing', (e) => e.scrollIntoView());
  await page.waitForTimeout(800);
  const monthly = await page.textContent('.section-pricing .tab-pane:not([hidden]) .plan-price');
  await page.click('.pricing-tab_btn button:nth-child(1)');
  await page.click('[role="tab"]:nth-of-type(1)').catch(() => {});
  const tabs = await page.$$('.pricing-tab_btn [role="tab"]');
  await tabs[1].click();
  await page.waitForTimeout(400);
  const annual = await page.textContent('.section-pricing .tab-pane:not([hidden]) .plan-price');
  check(
    'pricing tabs switch period',
    monthly !== annual,
    `${monthly?.trim()} -> ${annual?.trim()}`
  );

  await tabs[1].focus();
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(300);
  const backToMonthly = await page.textContent(
    '.section-pricing .tab-pane:not([hidden]) .plan-price'
  );
  check('tabs respond to arrow keys', backToMonthly === monthly);

  await page.$eval('.section-faq', (e) => e.scrollIntoView());
  await page.waitForTimeout(700);
  const faqButtons = await page.$$('.accordion-action');
  const firstExpanded = await faqButtons[0].getAttribute('aria-expanded');
  const firstPanelShown = await page.$eval('.accordion-faq_item:first-child .collapse', (e) =>
    e.classList.contains('show')
  );
  check(
    'accordion aria-expanded matches visible state',
    (firstExpanded === 'true') === firstPanelShown,
    `expanded=${firstExpanded} shown=${firstPanelShown}`
  );

  await faqButtons[2].click();
  await page.waitForTimeout(300);
  check('accordion opens on click', (await faqButtons[2].getAttribute('aria-expanded')) === 'true');
  await page.close();
}

// ---------- counters + carousels ----------
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);

  await page.$eval('.indicator-wrap', (e) => e.scrollIntoView());
  await page.waitForTimeout(2500);
  const counters = await page.$$eval('.odometer', (els) => els.map((e) => Number(e.textContent)));
  check(
    'all three counters reach their targets',
    counters.join(',') === STAT_VALUES,
    counters.join(',')
  );

  await page.$eval('.section-selected-work', (e) => e.scrollIntoView());
  await page.waitForTimeout(1200);
  const before = await page.textContent('.slick-nav .swiper-slide-active');
  await page.click('.section-selected-work .nav-next-swiper');
  await page.waitForTimeout(1200);
  const after = await page.textContent('.slick-nav .swiper-slide-active');
  check('work slider title tracks the image', before !== after, `${before} -> ${after}`);

  const yearText = await page.textContent('.section-selected-work .content-wrap-2 .col-right p');
  check(
    'work slider year updates with the project',
    /^20\d\d$/.test(yearText.trim()),
    yearText.trim()
  );
  await page.close();
}

// ---------- contact form ----------
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);
  await page.$eval('.section-cta', (e) => e.scrollIntoView());
  await page.waitForTimeout(700);

  await page.click('.form-cta button[type="submit"]');
  await page.waitForTimeout(300);
  const errorCount = await page.$$eval('.form-cta .field-error', (e) => e.length);
  check('empty submit surfaces validation errors', errorCount >= 3, `${errorCount} errors`);

  const invalid = await page.$$eval('.form-cta [aria-invalid="true"]', (e) => e.length);
  check('invalid fields set aria-invalid', invalid >= 2, `${invalid} fields`);

  await page.fill('.form-cta input[name="name"]', 'Test Person');
  await page.fill('.form-cta input[name="email"]', 'not-an-email');
  await page.click('.form-cta button[type="submit"]');
  await page.waitForTimeout(300);
  const emailErr = await page.$$eval('.form-cta .field-error', (els) =>
    els.some((e) => /valid email/i.test(e.textContent))
  );
  check('email format is validated', emailErr);

  // the custom listbox must actually set a value
  const combo = await page.$$('.nice-select');
  await combo[0].click();
  await page.waitForTimeout(250);
  await page.click('.nc-wrap:first-of-type .nice-select .option:nth-child(2)');
  await page.waitForTimeout(250);
  const selected = await page.inputValue('input[name="interest"]');
  check('select writes a real form value', selected.length > 0, selected || '(empty)');
  await page.close();
}

// ---------- routing ----------
{
  const page = await newPage();
  await page.goto(`${BASE}/projects`, { waitUntil: 'networkidle' });
  await ready(page);

  const cards = await page.$$eval('.article-blog', (e) => e.length);
  check('projects list renders cards', cards > 0, `${cards} cards`);

  await page.click('.article-blog:first-child .btn-action');
  await page.waitForTimeout(900);
  check('card navigates to detail', page.url().includes('/projects/'), page.url());

  await page.goBack();
  await page.waitForTimeout(900);
  check('browser back returns to the list', page.url().endsWith('/projects'), page.url());

  await page.goto(`${BASE}/projects/nope`, { waitUntil: 'networkidle' });
  await ready(page);
  check('unknown slug renders NotFound', await page.isVisible('.section-404'));

  await page.goto(`${BASE}/projects?category=${encodeURIComponent(FILTER_CATEGORY)}`, {
    waitUntil: 'networkidle',
  });
  await ready(page);
  const filtered = await page.$$eval('.article-blog', (e) => e.length);
  check(
    'category filter narrows the list',
    filtered > 0 && filtered < cards,
    `${filtered} of ${cards}`
  );

  // search
  await page.goto(`${BASE}/projects`, { waitUntil: 'networkidle' });
  await ready(page);
  await page.fill('#project-search', SEARCH_TERM);
  await page.waitForTimeout(400);
  const searched = await page.$$eval('.article-blog', (e) => e.length);
  check('sidebar search filters live', searched === 1, `${searched} results`);
  await page.close();
}

// ---------- responsive: no horizontal scroll at 320px ----------
for (const route of ['/', '/projects', `/projects/${SAMPLE_SLUG}`]) {
  const page = await newPage({ viewport: { width: 320, height: 800 } });
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  await ready(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  check(`no horizontal scroll at 320px on ${route}`, overflow <= 1, `${overflow}px`);
  await page.close();
}

// ---------- reduced motion ----------
{
  const page = await newPage({ reducedMotion: 'reduce' });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  check('preloader is skipped under reduced motion', !(await page.$('.preloader')));
  check('cursor trail is not rendered', !(await page.$('#trail')));

  const hidden = await page.$$eval(
    '.effectFade',
    (els) =>
      els.filter(
        (e) => getComputedStyle(e).opacity === '0' || getComputedStyle(e).visibility === 'hidden'
      ).length
  );
  check('no content left hidden by reveal animations', hidden === 0, `${hidden} hidden`);

  await page.$eval('.indicator-wrap', (e) => e.scrollIntoView());
  await page.waitForTimeout(600);
  const counters = await page.$$eval('.odometer', (els) => els.map((e) => Number(e.textContent)));
  check(
    'counters show final values immediately',
    counters.join(',') === STAT_VALUES,
    counters.join(',')
  );
  await page.close();
}

// ---------- accessibility basics ----------
{
  const page = await newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await ready(page);

  const h1 = await page.$$eval('h1', (e) => e.length);
  check('exactly one <h1> on home', h1 === 1, `${h1} found`);

  const landmarks = await page.evaluate(() => ({
    header: !!document.querySelector('header'),
    nav: !!document.querySelector('nav'),
    main: !!document.querySelector('main'),
    footer: !!document.querySelector('footer'),
  }));
  check(
    'semantic landmarks present',
    Object.values(landmarks).every(Boolean),
    JSON.stringify(landmarks)
  );

  const noAlt = await page.$$eval('img', (els) => els.filter((e) => !e.hasAttribute('alt')).length);
  check('every image has an alt attribute', noAlt === 0, `${noAlt} missing`);

  await page.keyboard.press('Tab');
  const firstFocus = await page.evaluate(() => document.activeElement?.className);
  check(
    'skip link is the first tab stop',
    String(firstFocus).includes('skip-link'),
    String(firstFocus)
  );
  await page.close();
}

await browser.close();

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.log('\nFailures:');
  for (const f of failed) console.log(`  - ${f.name} ${f.detail}`);
  process.exitCode = 1;
}
