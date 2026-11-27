import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errors=[]; page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
await page.waitForTimeout(250);
const r = await page.evaluate(() => {
  const errs=[]; const times=[];
  for (let t=0;t<=window.__state().duration;t+=0.25) {
    const a=performance.now();
    try { window.__drawAt(t); } catch(e){ errs.push({t,msg:e.message}); }
    times.push({t,ms:performance.now()-a});
  }
  times.sort((a,b)=>b.ms-a.ms);
  return {errs, worst:times.slice(0,8).map(x=>`${x.t}:${x.ms.toFixed(2)}`), n:times.length};
});
console.log('sweep', r.n, 'errors', r.errs.length, r.errs.slice(0,3), 'worst', r.worst.join(' '));
console.log('pageerrors', errors.length, errors.slice(0,3));
await browser.close();
