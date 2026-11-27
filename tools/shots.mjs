import { chromium } from 'playwright-core';

const times = (process.env.TIMES || '0').split(',').map(Number);
const prefix = process.env.PREFIX || 'shot';
const width = Number(process.env.W || 1600);
const height = Math.round(width * 9 / 16);

const browser = await chromium.launch({
  executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 20000 });
await page.waitForTimeout(250);
for (const t of times) {
  try {
    await page.evaluate((tt) => window.__drawAt(tt), t);
    await page.waitForTimeout(90);
    const name = `${prefix}_${String(t).replace('.', '_')}.png`;
    await page.locator('#stage').screenshot({ path: `stills/${name}` });
  } catch (e) {
    console.log('DRAW ERROR at', t, e.message);
  }
}
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
