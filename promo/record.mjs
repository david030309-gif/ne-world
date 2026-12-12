// Records phone clips of the live Glob app frame by frame (virtual clock), so motion is smooth on a slow server.
import { chromium } from 'playwright';
import fs from 'fs'; import { execFileSync } from 'child_process';
const BASE = 'https://david030309-gif.github.io/ne-world/';
const OUT = 'promo/out'; fs.mkdirSync(OUT, { recursive: true });
const only = (process.env.SCENES || '').split(',').filter(Boolean);
const shard = +(process.env.SHARD || 0), shards = +(process.env.SHARDS || 1);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FT = 1000 / 30;
const TOUCH = `(()=>{if(window.__td)return;window.__td=1;const st=document.createElement('style');st.textContent='.__t{position:fixed;z-index:2147483647;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.5);border:2px solid rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(0,0,0,.25);pointer-events:none;animation:__t .45s ease-out forwards}@keyframes __t{from{transform:scale(.5);opacity:1}to{transform:scale(1.4);opacity:0}}';(document.head||document.documentElement).appendChild(st);addEventListener('pointerdown',e=>{const d=document.createElement('div');d.className='__t';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.documentElement.appendChild(d);setTimeout(()=>d.remove(),500)},true)})()`;

class Shot {
  constructor(page, name) { this.page = page; this.name = name; this.n = 0; this.dir = `/tmp/fr/${name}`; fs.mkdirSync(this.dir, { recursive: true }); this.rate = 0.12; this.t = Date.now(); }
  async init() { this.cdp = await this.page.context().newCDPSession(this.page); await this.cdp.send('Animation.enable'); await this.cdp.send('Animation.setPlaybackRate', { playbackRate: this.rate }); }
  // advance the page clock one frame and save a screenshot; cb(i) runs before each frame
  async frames(count, cb) {
    for (let i = 0; i < count; i++) {
      if (cb) await cb(i, count);
      await this.page.clock.runFor(FT);
      const buf = await this.page.screenshot({ type: 'jpeg', quality: 92 });
      fs.writeFileSync(`${this.dir}/${String(this.n++).padStart(5, '0')}.jpg`, buf);
      if (this.n % 8 === 0) { const per = (Date.now() - this.t) / 8; this.t = Date.now(); this.rate = Math.max(0.02, Math.min(1, FT / per)); await this.cdp.send('Animation.setPlaybackRate', { playbackRate: this.rate }).catch(() => {}); }
    }
  }
  async wait(sec) { await this.frames(Math.round(sec * 30)); }
  async done() {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', `${this.dir}/%05d.jpg`, '-vf', 'scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', `${OUT}/${this.name}.mp4`]);
    console.log(`${this.name}: ${this.n} frames (${(this.n / 30).toFixed(1)} s)`);
    await this.page.context().close();
  }
}
async function newPage({ intro = false, lang = 'ru', theme = '' } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'ru-RU', timezoneId: 'Europe/Zurich', colorScheme: 'dark' });
  await ctx.addInitScript(({ intro, lang, theme }) => { try { if (!intro) sessionStorage.setItem('nwIntro', '1'); localStorage.setItem('nwLang', lang); if (theme) localStorage.setItem('nwTheme', theme); } catch (e) {} }, { intro, lang, theme });
  await ctx.addInitScript(TOUCH);
  const page = await ctx.newPage();
  await page.clock.install();
  return page;
}
// load the page with time running normally, then freeze the clock and start filming
async function open(name, hash, opts = {}, settle = 5000) {
  const p = await newPage(opts);
  await p.goto(BASE + hash, { waitUntil: 'load' }); await sleep(settle);
  const now = await p.evaluate(() => Date.now()); try { await p.clock.pauseAt(now + 200); } catch (e) { await p.clock.pauseAt(now + 5000); }
  const s = new Shot(p, name); await s.init(); return s;
}
// same as open(), but the clock is frozen before loading and pushed forward by hand while the page settles
async function openPaused(name, hash, opts = {}, settle = 7000) {
  const p = await newPage(opts); await p.clock.pauseAt(Date.now() + 1000);
  p.goto(BASE + hash).catch(() => {});
  for (let t = 0; t < settle; t += 100) { await sleep(100); await p.clock.runFor(100).catch(() => {}); }
  const s = new Shot(p, name); await s.init(); return s;
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const box = async (p, sel) => { const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {}); const b = await el.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
async function scroll(s, dy, sec) { const y0 = await s.page.evaluate(() => scrollY); await s.frames(Math.round(sec * 30), (i, n) => s.page.evaluate(y => scrollTo(0, y), y0 + dy * ease((i + 1) / n))); }
async function drag(s, x0, y0, x1, y1, sec) {
  await s.page.mouse.move(x0, y0); await s.page.mouse.down();
  await s.frames(Math.round(sec * 30), (i, n) => { const e = 1 - Math.pow(1 - (i + 1) / n, 2); return s.page.mouse.move(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e); });
  await s.page.mouse.up();
}
async function city(s, name) { const c = await box(s.page, `text=${name} >> visible=true`).catch(() => null); if (c) await s.page.mouse.click(c.x, c.y); else console.log('no button', name); }
async function tap(s, sel) { const c = await box(s.page, sel); await s.page.mouse.click(c.x, c.y); }

const S = {
  async intro() { const p = await newPage({ intro: true }); await p.clock.pauseAt(Date.now() + 1000); p.goto(BASE + '#globe').catch(() => {}); await sleep(1200); const s = new Shot(p, 'intro'); await s.init(); await s.wait(4.6); await drag(s, 250, 290, 110, 300, 1.0); await s.wait(0.6); await s.done(); },
  async globe() { const s = await openPaused('globe', '#globe', {}, 8000); await drag(s, 290, 300, 70, 280, 1.1); await s.wait(0.3); await tap(s, '[data-gz="1"]'); await s.wait(0.4); await tap(s, '[data-gz="1"]'); await s.wait(0.6); await drag(s, 120, 300, 240, 320, 0.9); await s.wait(0.6); await s.done(); },
  async pick() { const s = await open('pick', '#globe', {}, 7000); await scroll(s, 520, 0.8); await s.wait(0.3); await tap(s, 'a.crow[data-r="ch"]'); await s.wait(2.6); await s.done(); },
  async chfeed() { const s = await open('chfeed', '#ch'); await s.wait(0.2); await scroll(s, 3000, 2.8); await s.wait(0.4); await s.done(); },
  async article() { const p0 = await open('article', '#ch'); const s = p0; await scroll(s, 640, 0.5); await s.wait(0.3); await tap(s, '#feed a[href^="#ch-1"]'); await s.wait(1.3); await scroll(s, 800, 1.3); await s.wait(0.3); await s.done(); },
  async search() { const s = await open('search', '#uk'); await s.wait(0.3); await tap(s, '#searchBtn'); await s.wait(0.4); const w = 'Лондон'; let k = 0; await s.frames(w.length * 4, i => i % 4 === 0 ? s.page.keyboard.type(w[k++]) : null); await s.wait(1.0); await scroll(s, 420, 0.9); await s.done(); },
  async chmap() { const s = await open('chmap', '#ch-map', {}, 9000); await scroll(s, 60, 0.3); await s.wait(0.2); await tap(s, '[data-chj="zh"]'); await s.wait(2.4); await s.done(); },
  async ukfeed() { const s = await open('ukfeed', '#uk'); await scroll(s, 2600, 2.4); await s.wait(0.3); await s.done(); },
  async ukmap() { const s = await open('ukmap', '#uk-map', {}, 9000); await scroll(s, 150, 0.4); await s.wait(0.2); await tap(s, '[data-ukj]:nth-child(2)'); await s.wait(2.6); await s.done(); },
  async ilfeed() { const s = await open('ilfeed', '#il', {}, 6000); await scroll(s, 1800, 2.2); await s.wait(0.3); await s.done(); },
  async ilmap() { const s = await open('ilmap', '#il-map', {}, 10000); await s.wait(0.3); await tap(s, '[data-ilj="ta"]'); await s.wait(2.4); await s.done(); },
  async mcfeed() { const s = await open('mcfeed', '#mc', {}, 6000); await scroll(s, 2000, 2.3); await s.wait(0.3); await s.done(); },
  async mcmap() { const s = await open('mcmap', '#mc-map', {}, 9000); await s.wait(0.3); await tap(s, '[data-mcj="nice"]'); await s.wait(2.4); await s.done(); },
  async aefeed() { const s = await open('aefeed', '#ae', {}, 6000); await scroll(s, 1800, 2.2); await s.wait(0.3); await s.done(); },
  async dvizh() { const s = await open('dvizh', '#ch-dvizh'); await scroll(s, 1600, 2.0); await s.wait(0.3); await s.done(); },
  async switcher() { const s = await open('switcher', '#uk'); await s.wait(0.3); await tap(s, '#regionBtn'); await s.wait(0.9); await tap(s, '#cmenu a[href="#ae"]').catch(() => {}); await s.wait(2.2); await s.done(); },
  async theme() { const s = await open('theme', '#ch'); await s.wait(0.4); await tap(s, '#themeBtn'); await s.wait(1.2); await scroll(s, 900, 1.0); await s.wait(0.3); await s.done(); },
  async langmenu() { const s = await open('langmenu', '#uk'); await s.wait(0.3); await tap(s, '#langBtn'); await s.wait(1.4); await s.done(); },
  async enfeed() { const s = await open('enfeed', '#uk', { lang: 'en' }); await s.wait(0.2); await scroll(s, 1600, 2.0); await s.wait(0.3); await s.done(); },
  async globelight() { const s = await openPaused('globelight', '#globe', { theme: 'light' }, 8000); await drag(s, 290, 300, 90, 300, 1.2); await s.wait(0.8); await s.done(); },
};
const keys = Object.keys(S).filter((k, i) => (only.length ? only.includes(k) : true) && i % shards === shard);
for (const k of keys) { try { await S[k](); } catch (e) { console.log(k, 'FAILED', e.message.split('\n')[0]); } }
await browser.close();
