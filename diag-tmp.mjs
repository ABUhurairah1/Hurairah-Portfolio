import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:5199/', { waitUntil: 'commit' });
await p.waitForFunction(() => !!document.querySelector('#preloader .site-name span'));
// freeze the timeline so it doesn't vanish
await p.waitForTimeout(300);
const info = await p.evaluate(() => {
  const s = document.querySelector('#preloader .site-name span');
  const cs = getComputedStyle(s);
  const r = s.getBoundingClientRect();
  return { display: cs.display, overflowX: cs.overflowX, overflowY: cs.overflowY,
           lineHeight: cs.lineHeight, fontSize: cs.fontSize, h: r.height, w: r.width,
           parentDisplay: getComputedStyle(s.parentElement).display };
});
console.log(info);
