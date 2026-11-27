import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
await page.waitForTimeout(300);
const scenes = await page.evaluate(() => window.__scenes.map(s => ({id:s.id,start:s.start,end:s.end})));
fs.mkdirSync('stills/starts2', { recursive: true });
for (const s of scenes) {
  await page.evaluate(t => window.__drawAt(t), s.start + 0.4);
  await page.waitForTimeout(30);
  await page.locator('#stage').screenshot({ path: `stills/starts2/${s.id}.png` });
}
console.log('done', scenes.length);
await browser.close();
