// Records short phone clips of the live Glob app for the promo video.
import { chromium } from 'playwright';
import fs from 'fs'; import { execFileSync } from 'child_process';
const BASE = 'https://david030309-gif.github.io/ne-world/';
const OUT = 'promo/out'; fs.mkdirSync(OUT, { recursive: true });
const only = (process.env.SCENES || '').split(',').filter(Boolean);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TOUCH = `(()=>{if(window.__td)return;window.__td=1;const st=document.createElement('style');st.textContent='.__t{position:fixed;z-index:2147483647;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.9);pointer-events:none;animation:__t .5s ease-out forwards}@keyframes __t{from{transform:scale(.4);opacity:1}to{transform:scale(1.5);opacity:0}}';document.documentElement.appendChild(st);addEventListener('pointerdown',e=>{const d=document.createElement('div');d.className='__t';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.documentElement.appendChild(d);setTimeout(()=>d.remove(),600)},true)})()`;
async function newPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'ru-RU', timezoneId: 'Europe/Zurich', colorScheme: 'dark' });
  await ctx.addInitScript(({ intro, lang, theme }) => {
    try { if (!intro) sessionStorage.setItem('nwIntro', '1'); localStorage.setItem('nwLang', lang || 'ru'); if (theme) localStorage.setItem('nwTheme', theme); } catch (e) {}
  }, opts);
  await ctx.addInitScript(TOUCH);
  return await ctx.newPage();
}
async function record(page, name, fn) {
  const cdp = await page.context().newCDPSession(page);
  const dir = `/tmp/fr/${name}`; fs.mkdirSync(dir, { recursive: true });
  const frames = [];
  cdp.on('Page.screencastFrame', async f => { const i = frames.length; fs.writeFileSync(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(f.data, 'base64')); frames.push(f.metadata.timestamp); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {} });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 });
  const t0 = Date.now(); await fn(); const t1 = Date.now();
  await cdp.send('Page.stopScreencast'); await sleep(300);
  if (!frames.length) { console.log(name, 'no frames'); return; }
  // concat list with real durations -> CFR 30
  let list = '';
  for (let i = 0; i < frames.length; i++) { const d = i + 1 < frames.length ? frames[i + 1] - frames[i] : 1 / 30; list += `file '${dir}/${String(i).padStart(5, '0')}.jpg'\nduration ${Math.max(d, 0.001).toFixed(4)}\n`; }
  list += `file '${dir}/${String(frames.length - 1).padStart(5, '0')}.jpg'\n`;
  fs.writeFileSync(`${dir}/list.txt`, list);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, '-vf', 'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', `${OUT}/${name}.mp4`]);
  const span = frames[frames.length - 1] - frames[0];
  console.log(`${name}: ${frames.length} frames, ${(frames.length / Math.max(span, .01)).toFixed(1)} fps, ${((t1 - t0) / 1000).toFixed(1)} s`);
}
async function smoothScroll(page, dy, ms) {
  await page.evaluate(([dy, ms]) => new Promise(res => { const y0 = scrollY, t0 = performance.now(); const e = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; (function f(now) { const t = Math.min(1, (now - t0) / ms); scrollTo(0, y0 + dy * e(t)); t < 1 ? requestAnimationFrame(f) : res(); })(t0); }), [dy, ms]);
}
async function drag(page, x0, y0, x1, y1, ms) {
  await page.mouse.move(x0, y0); await page.mouse.down(); const n = Math.round(ms / 16);
  for (let i = 1; i <= n; i++) { const t = i / n, e = 1 - Math.pow(1 - t, 2); await page.mouse.move(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e); await sleep(16); }
  await page.mouse.up();
}
const tap = async (page, sel) => { const el = page.locator(sel).first(); await el.scrollIntoViewIfNeeded().catch(() => {}); const b = await el.boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };
const go = async (page, hash, wait = 3500) => { await page.goto(BASE + hash, { waitUntil: 'load' }); await sleep(wait); };

const S = {
  async intro() { const p = await newPage({ intro: true }); await record(p, 'intro', async () => { await p.goto(BASE + '#globe'); await sleep(5200); await drag(p, 250, 300, 90, 320, 900); await sleep(800); }); },
  async globe() { const p = await newPage(); await go(p, '#globe', 5000); await record(p, 'globe', async () => { await drag(p, 280, 300, 80, 280, 1100); await sleep(400); await tap(p, '[data-gz="1"]'); await sleep(500); await tap(p, '[data-gz="1"]'); await sleep(700); await drag(p, 120, 300, 260, 330, 900); await sleep(900); }); },
  async pick() { const p = await newPage(); await go(p, '#globe', 5000); await tap(p, '#phint'); await sleep(1200); await record(p, 'pick', async () => { await sleep(400); await tap(p, 'a.crow[data-r="ch"]'); await sleep(3600); }); },
  async chfeed() { const p = await newPage(); await go(p, '#ch', 5000); await record(p, 'chfeed', async () => { await sleep(300); await smoothScroll(p, 3200, 3000); await sleep(400); }); },
  async article() { const p = await newPage(); await go(p, '#ch', 5000); await smoothScroll(p, 700, 400); await sleep(800); await record(p, 'article', async () => { await sleep(300); await tap(p, '#feed a[href^="#ch-1"]'); await sleep(1800); await smoothScroll(p, 900, 1400); await sleep(500); }); },
  async search() { const p = await newPage(); await go(p, '#uk', 5000); await record(p, 'search', async () => { await tap(p, '#searchBtn'); await sleep(500); await p.keyboard.type('Лондон', { delay: 110 }); await sleep(1600); await smoothScroll(p, 500, 900); await sleep(300); }); },
  async chmap() { const p = await newPage(); await go(p, '#ch-map', 7000); await record(p, 'chmap', async () => { await sleep(500); await drag(p, 200, 380, 140, 300, 900); await sleep(1600); }); },
  async ukfeed() { const p = await newPage(); await go(p, '#uk', 5000); await record(p, 'ukfeed', async () => { await sleep(300); await smoothScroll(p, 2600, 2600); await sleep(300); }); },
  async ukmap() { const p = await newPage(); await go(p, '#uk-map', 8000); await record(p, 'ukmap', async () => { await sleep(400); await p.getByText('Лондон', { exact: true }).first().click().catch(() => {}); await sleep(2600); }); },
  async ilfeed() { const p = await newPage(); await go(p, '#il', 6000); await record(p, 'ilfeed', async () => { await sleep(500); await smoothScroll(p, 1800, 2200); await sleep(300); }); },
  async ilmap() { const p = await newPage(); await go(p, '#il-map', 9000); await record(p, 'ilmap', async () => { await sleep(500); await drag(p, 180, 400, 200, 260, 900); await sleep(1800); }); },
  async mcfeed() { const p = await newPage(); await go(p, '#mc', 6000); await record(p, 'mcfeed', async () => { await sleep(500); await smoothScroll(p, 2000, 2400); await sleep(300); }); },
  async mcmap() { const p = await newPage(); await go(p, '#mc-map', 8000); await record(p, 'mcmap', async () => { await sleep(500); await drag(p, 220, 380, 150, 330, 900); await sleep(1800); }); },
  async aefeed() { const p = await newPage(); await go(p, '#ae', 6000); await record(p, 'aefeed', async () => { await sleep(500); await smoothScroll(p, 1800, 2200); await sleep(300); }); },
  async dvizh() { const p = await newPage(); await go(p, '#ch-dvizh', 5000); await record(p, 'dvizh', async () => { await sleep(300); await smoothScroll(p, 1600, 2000); await sleep(300); }); },
  async switcher() { const p = await newPage(); await go(p, '#uk', 5000); await record(p, 'switcher', async () => { await sleep(300); await tap(p, '#regionBtn'); await sleep(1200); await tap(p, '#cmenu a[href="#il"]').catch(() => {}); await sleep(2600); }); },
  async theme() { const p = await newPage(); await go(p, '#ch', 5000); await record(p, 'theme', async () => { await sleep(500); await tap(p, '#themeBtn'); await sleep(1300); await tap(p, '#themeBtn'); await sleep(900); }); },
  async lang() { const p = await newPage(); await go(p, '#uk', 5000); await record(p, 'lang', async () => { await sleep(300); await tap(p, '#langBtn'); await sleep(800); await p.locator('#lmenu button, #lmenu a').filter({ hasText: /EN|English/ }).first().click().catch(e => console.log('lang', e.message)); await sleep(3500); }); },
  async globelight() { const p = await newPage({ theme: 'light' }); await go(p, '#globe', 5000); await record(p, 'globelight', async () => { await drag(p, 280, 300, 100, 300, 1100); await sleep(1200); }); },
};
for (const [k, f] of Object.entries(S)) { if (only.length && !only.includes(k)) continue; try { await f(); } catch (e) { console.log(k, 'FAILED', e.message); } }
await browser.close();
