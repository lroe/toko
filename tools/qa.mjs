import { chromium } from 'playwright-core';
import fs from 'node:fs';

const W = 1280;
const H = 720;
const browser = await chromium.launch({
  executablePath: '/home/jeevankumar/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('http://127.0.0.1:4173/preview/?capture=1&t=0&scale=1.333', { waitUntil: 'load' });
await page.waitForFunction(() => window.__state && window.__state().ready, null, { timeout: 30000 });
await page.waitForTimeout(300);

const scenes = await page.evaluate(() => window.__scenes.map((s) => ({ id: s.id, start: s.start, end: s.end })));

// full draw sweep + frame-time
const sweep = await page.evaluate(() => {
  const errs = [];
  const times = [];
  for (let t = 0; t <= window.__state().duration; t += 0.5) {
    const a = performance.now();
    try { window.__drawAt(t); } catch (e) { errs.push({ t, msg: e.message }); }
    times.push({ t, ms: performance.now() - a });
  }
  times.sort((a, b) => b.ms - a.ms);
  return { errs, worst: times.slice(0, 12), count: times.length };
});
console.log('SWEEP errors:', sweep.errs.length, sweep.errs.slice(0, 5));
console.log('FRAME worst at 2K:', sweep.worst.map((x) => `${x.t}:${x.ms.toFixed(2)}ms`).join(' '));

// starts + midpoints
fs.mkdirSync('stills/qa', { recursive: true });
const shots = [];
for (const s of scenes) {
  shots.push({ t: s.start + 0.4, name: `${s.id}_start` });
  shots.push({ t: (s.start + s.end) / 2, name: `${s.id}_mid` });
}
const startErrs = [];
for (const shot of shots) {
  try {
    await page.evaluate((t) => window.__drawAt(t), shot.t);
    await page.waitForTimeout(20);
    await page.locator('#stage').screenshot({ path: `stills/qa/${shot.name}.png` });
  } catch (e) {
    startErrs.push({ ...shot, msg: e.message });
  }
}
console.log('SHOT errors:', startErrs.length, startErrs.slice(0, 5));

// audio play + seek + duration
await page.evaluate(() => { window.__audio.currentTime = 0; });
await page.evaluate(() => window.__play());
await page.waitForTimeout(1500);
const playState = await page.evaluate(() => ({
  state: window.__state(),
  t: window.__audio.currentTime,
  paused: window.__audio.paused,
  ready: window.__audio.readyState,
}));
console.log('PLAY:', JSON.stringify(playState));
const seeks = [];
for (const t of [0, 300, 600, 900, 1003]) {
  await page.evaluate((tt) => window.__seek(tt), t);
  await page.waitForTimeout(80);
  seeks.push(await page.evaluate(() => ({ t: window.__state().playhead, a: window.__audio.currentTime })));
}
console.log('SEEKS:', JSON.stringify(seeks));

console.log('CONSOLE errors:', errors.length ? errors.slice(0, 5) : 'none');
console.log('SCENES:', scenes.length, 'DURATION:', await page.evaluate(() => window.__state().duration));
await browser.close();
