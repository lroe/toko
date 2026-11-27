import { chromium } from 'playwright-core';
const browser = await chromium.launch({
  executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  headless: true,
  args: ['--no-sandbox','--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
page.on('console', m => console.log('CONSOLE', m.type(), m.text()));
page.on('pageerror', e => console.log('PAGEERROR', e.message));
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 20000 });
await page.waitForTimeout(300);
for (const t of [0.2, 5.8, 8.8, 12.4, 21.6, 26.4, 28.2, 31.5, 36.6, 39.4, 42.6, 45.2]) {
  await page.evaluate((tt) => window.__drawAt(tt), t);
  await page.waitForTimeout(120);
  await page.locator('#stage').screenshot({ path: `./stills/hook_${String(t).replace('.','_')}.png` });
}
await browser.close();
