import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
await page.waitForTimeout(300);
for (const t of [103, 204.5, 343.5, 652, 836, 883.5]) {
  const r = await page.evaluate((tt) => {
    const out = [];
    for (let i=0;i<6;i++) { const a=performance.now(); window.__drawAt(tt); out.push((performance.now()-a).toFixed(1)); }
    return out;
  }, t);
  console.log(t, r.join(' '));
}
await browser.close();
