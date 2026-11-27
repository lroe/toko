import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
await page.waitForTimeout(300);
for (let pass = 1; pass <= 3; pass++) {
  const r = await page.evaluate(() => {
    const times = [];
    for (let t = 0; t <= window.__state().duration; t += 0.5) {
      const a = performance.now();
      window.__drawAt(t);
      times.push({ t, ms: performance.now() - a });
    }
    times.sort((a,b)=>b.ms-a.ms);
    return times.slice(0, 12).map(x=>`${x.t}:${x.ms.toFixed(1)}`);
  });
  console.log('pass', pass, r.join(' '));
}
await browser.close();
