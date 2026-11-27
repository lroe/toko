import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
for (const [w,h,name] of [[390,844,'portrait'],[844,390,'landscape']]) {
  const page = await browser.newPage({ viewport: { width:w, height:h }, deviceScaleFactor: 1, isMobile:true, hasTouch:true });
  await page.goto('http://127.0.0.1:4173/preview/?t=892', { waitUntil:'load' });
  await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout:30000 });
  await page.waitForTimeout(400);
  const m = await page.evaluate(() => {
    const s=document.querySelector('#shell').getBoundingClientRect();
    const u=document.querySelector('#ui').getBoundingClientRect();
    const c=document.querySelector('#stage').getBoundingClientRect();
    return { shell:{w:s.width,h:s.height}, ui:{x:u.x,y:u.y,w:u.width,h:u.height}, canvas:{w:c.width,h:c.height}, scrollW:document.documentElement.scrollWidth, scrollH:document.documentElement.scrollHeight };
  });
  console.log(name, JSON.stringify(m));
  await page.screenshot({ path:`stills/mobile_${name}.png` });
  await page.close();
}
await browser.close();
