import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=900&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
const res = await page.evaluate(async () => {
  window.__seek(900);
  window.__play();
  const deltas=[]; let last=performance.now();
  await new Promise((resolve)=>{
    let n=0;
    function f(now){ deltas.push(now-last); last=now; n++; if(n<600) requestAnimationFrame(f); else resolve(); }
    requestAnimationFrame(f);
  });
  deltas.sort((a,b)=>b-a);
  return { max: deltas.slice(0,10).map(x=>x.toFixed(1)), avg:(deltas.reduce((a,b)=>a+b,0)/deltas.length).toFixed(2), state:window.__state() };
});
console.log(JSON.stringify(res));
await browser.close();
