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
const TOUCH_UNUSED = `(()=>{if(window.__td)return;window.__td=1;const st=document.createElement('style');st.textContent='.__t{position:fixed;z-index:2147483647;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.5);border:2px solid rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(0,0,0,.25);pointer-events:none;animation:__t .45s ease-out forwards}@keyframes __t{from{transform:scale(.5);opacity:1}to{transform:scale(1.4);opacity:0}}';(document.head||document.documentElement).appendChild(st);addEventListener('pointerdown',e=>{const d=document.createElement('div');d.className='__t';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.documentElement.appendChild(d);setTimeout(()=>d.remove(),500)},true)})()`;

const CURSOR = `(()=>{if(window.__cu)return;window.__cu=1;const go=()=>{const st=document.createElement('style');st.textContent='#__cur{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:26px;height:38px;transform-origin:4px 3px;transition:none}#__cur.dn{transform:scale(.82)}.__rp{position:fixed;z-index:2147483646;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:2px solid rgba(255,255,255,.85);pointer-events:none;animation:__rp .4s ease-out forwards}@keyframes __rp{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}';document.documentElement.appendChild(st);const c=document.createElement('div');c.id='__cur';c.innerHTML='<svg viewBox="0 0 26 38" width="26" height="38"><path d="M3 2 L3 29 L9.5 23 L14 34 L18.5 32 L14 21.5 L22.5 21.5 Z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';document.documentElement.appendChild(c);addEventListener('mousemove',e=>{c.style.left=e.clientX-3+'px';c.style.top=e.clientY-2+'px'},true);addEventListener('mousedown',e=>{c.classList.add('dn');const d=document.createElement('div');d.className='__rp';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.documentElement.appendChild(d);setTimeout(()=>d.remove(),450)},true);addEventListener('mouseup',()=>c.classList.remove('dn'),true)};document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go()})()`;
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
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', `${this.dir}/%05d.jpg`, '-vf', 'scale=1920:1080,format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', `${OUT}/${this.name}.mp4`]);
    console.log(`${this.name}: ${this.n} frames (${(this.n / 30).toFixed(1)} s)`);
    await this.page.context().close();
  }
}
async function newPage({ intro = false, lang = 'ru', theme = '', vw = 1440 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: vw, height: Math.round(vw * 9 / 16) }, deviceScaleFactor: 1920 / vw, isMobile: false, hasTouch: false, locale: 'ru-RU', timezoneId: 'Europe/Zurich', colorScheme: 'dark' });
  await ctx.addInitScript(({ intro, lang, theme }) => { try { if (!intro) sessionStorage.setItem('nwIntro', '1'); localStorage.setItem('nwLang', lang); if (theme) localStorage.setItem('nwTheme', theme); } catch (e) {} }, { intro, lang, theme });
  await ctx.addInitScript(CURSOR);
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

// extra beacons for the promo only: countries with large Russian-speaking communities (the live site is not changed)
const XB = [[10.4,51.1],[2.4,46.8],[-3.7,40.4],[12.5,42.5],[5.3,52.2],[4.5,50.8],[14.5,47.6],[15.5,49.8],[19.4,52.1],[24.6,56.9],[25.0,58.6],[23.9,55.2],
 [25.7,61.9],[33.2,35.0],[22.9,39.0],[-8.2,39.6],[19.3,42.7],[20.9,44.0],[43.4,42.3],[44.5,40.2],[35.2,39.0],[66.9,48.0],[64.6,41.4],[74.6,41.2],
 [-74.0,40.7],[-79.4,43.7],[98.3,7.9],[115.2,-8.4],[18.6,60.1],[10.7,59.9],[9.5,56.0],[-8.2,53.4],[25.5,42.7],[19.5,47.2],[28.4,47.0],[-118.2,34.0],[-80.2,25.8]];
const XBCODE = `;(()=>{const X=${JSON.stringify(XB)},P=['#e5484d','#3b82f6','#22c55e','#eab308','#a855f7','#06b6d4','#f97316','#ec4899'],now=performance.now();
 X.forEach((c,i)=>{if(!vis(c))return;const [x,y]=proj(c),a=P[i%P.length];
  const g=ctx.createRadialGradient(x,y,0,x,y,14);g.addColorStop(0,a);g.addColorStop(.35,a+'99');g.addColorStop(1,a+'00');
  ctx.fillStyle=g;ctx.globalAlpha=labelA*.65;ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();
  const ph=((now/2400)+(i%9)/9)%1;ctx.globalAlpha=labelA*(1-ph)*.75;ctx.strokeStyle=a;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,4.5+ph*17,0,7);ctx.stroke();
  ctx.globalAlpha=labelA;ctx.beginPath();ctx.arc(x,y,3.3,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle=a;ctx.stroke()})})();`;
async function moreBeacons(page) {
  await page.route(/\/app\.js/, async route => { const r = await route.fetch(); let b = await r.text();
    const at = 'ctx.globalAlpha=labelA;\n    const lab='; if (!b.includes(at)) console.log('beacon hook missing');
    b = b.replace(at, XBCODE + at); await route.fulfill({ response: r, body: b }); });
}
// same as open(), but the clock is frozen before loading and pushed forward by hand while the page settles
async function openPaused(name, hash, opts = {}, settle = 7000) {
  const p = await newPage(opts); if (opts.beacons) await moreBeacons(p); await p.clock.pauseAt(Date.now() + 1000);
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


let CX = 720, CY = 600;
// glide the cursor to a target (selector or point), then click it
async function glide(s, target, frames = 11, click = true) {
  let x, y;
  if (typeof target === 'string') { const el = s.page.locator(target).first(); const b = await el.boundingBox(); if (!b) { console.log(s.name, 'missing', target); return; } x = b.x + b.width / 2; y = b.y + b.height / 2; } else ({ x, y } = target);
  const x0 = CX, y0 = CY;
  await s.frames(frames, (i, n) => { const e = ease((i + 1) / n); CX = x0 + (x - x0) * e; CY = y0 + (y - y0) * e + Math.sin(Math.PI * (i + 1) / n) * -18; return s.page.mouse.move(CX, CY); });
  CX = x; CY = y;
  if (click) { await s.page.mouse.down(); await s.frames(2); await s.page.mouse.up(); await s.frames(1); }
}
async function start(s) { const v = s.page.viewportSize(); CX = v.width * 0.62; CY = v.height * 0.8; await s.page.mouse.move(CX, CY); }
async function wheel(s, dy, sec) { await scroll(s, dy, sec); }
const S = {
  async dglobe() { const s = await openPaused('dglobe', '#globe', { beacons: true }, 8000); await start(s);
    for (const k of ['ch', 'uk', 'il', 'mc', 'ae']) { await glide(s, `a.crow[data-r="${k}"]`, 9, false); await s.wait(0.35); }
    await glide(s, { x: 470, y: 400 }, 9, false); await drag(s, 470, 400, 300, 380, 0.8); CX = 300; CY = 380;
    await glide(s, '[data-gz="1"]', 8); await s.wait(0.25); await glide(s, '[data-gz="1"]', 4); await s.wait(0.5);
    await glide(s, 'a.crow[data-r="ch"]', 10); await s.wait(1.6); await s.done(); },
  async dfeed() { const s = await open('dfeed', '#ch', { vw: 1100 }); await start(s);
    for (let i = 2; i <= 6; i++) { await glide(s, `#chips a:nth-child(${i})`, 8); await s.wait(0.35); }
    await glide(s, '#chips a:nth-child(1)', 8); await s.wait(0.4);
    await glide(s, '#feed a[href^="#ch-1"]', 10); await s.wait(1.0); await scroll(s, 500, 0.8); await s.wait(0.3); await s.done(); },
  async dchmap() { const s = await open('dchmap', '#ch-map', {}, 9000); await start(s);
    for (const k of ['zh', 'ge', 'be', 'all']) { await glide(s, `[data-chj="${k}"]`, 9); await s.wait(1.0); }
    await s.done(); },
  async dukmap() { const s = await open('dukmap', '#uk-map', {}, 9000); await start(s);
    await glide(s, '[data-ukj]:nth-child(2)', 10); await s.wait(1.4); await glide(s, '[data-ukj]:nth-child(1)', 9); await s.wait(1.2); await s.done(); },
  async dilmap() { const s = await open('dilmap', '#il-map', {}, 10000); await start(s);
    await glide(s, '[data-ilj="ta"]', 10); await s.wait(1.2); await glide(s, '[data-ilj="jer"]', 9); await s.wait(1.2);
    for (let i = 2; i <= 4; i++) { await glide(s, `[data-ilf]:nth-child(${i})`, 7); await s.wait(0.4); }
    await glide(s, '[data-ilf]:nth-child(1)', 7); await s.wait(0.5); await s.done(); },
  async dmcmap() { const s = await open('dmcmap', '#mc-map', {}, 9000); await start(s);
    await glide(s, '[data-mcj="nice"]', 10); await s.wait(1.1);
    for (let i = 2; i <= 4; i++) { await glide(s, `[data-mcf]:nth-child(${i})`, 7); await s.wait(0.4); }
    await glide(s, '[data-mcf]:nth-child(1)', 7); await glide(s, '[data-mcj="mc"]', 9); await s.wait(1.1); await s.done(); },
  async dswitch() { const s = await open('dswitch', '#uk', { vw: 1100 }); await start(s);
    await glide(s, '#regionBtn', 10); await s.wait(0.5); await glide(s, '#cmenu a[href="#il"]', 9); await s.wait(1.3);
    await glide(s, '#regionBtn', 9); await s.wait(0.4); await glide(s, '#cmenu a[href="#ae"]', 9); await s.wait(1.3); await s.done(); },
  async dtheme() { const s = await open('dtheme', '#mc', { vw: 1100 }); await start(s);
    await glide(s, '#themeBtn', 10); await s.wait(0.9); await glide(s, '#chips a:nth-child(2)', 9); await s.wait(0.4); await glide(s, '#themeBtn', 9); await s.wait(0.8); await s.done(); },
  async dsearch() { const s = await open('dsearch', '#uk', { vw: 1100 }); await start(s);
    await glide(s, '#searchBtn', 10); await s.wait(0.3); const w = 'Лондон'; let k = 0; await s.frames(w.length * 3, i => i % 3 === 0 ? s.page.keyboard.type(w[k++]) : null); await s.wait(0.8); await scroll(s, 400, 0.7); await s.done(); },
  async den() { const s = await open('den', '#uk', { lang: 'en', vw: 1100 }); await start(s);
    for (let i = 2; i <= 4; i++) { await glide(s, `#chips a:nth-child(${i})`, 8); await s.wait(0.35); }
    await glide(s, '#feed a[href^="#uk-"]', 10); await s.wait(1.2); await s.done(); },
  async dil() { const s = await open('dil', '#il', { vw: 1100 }, 6000); await start(s); await s.wait(0.3); await scroll(s, 900, 1.2);
    for (let i = 2; i <= 3; i++) { await glide(s, `#chips a:nth-child(${i})`, 8); await s.wait(0.35); } await s.done(); },
};
const keys = Object.keys(S).filter((k, i) => (only.length ? only.includes(k) : true) && i % shards === shard);
for (const k of keys) { try { await S[k](); } catch (e) { console.log(k, 'FAILED', e.message.split('\n')[0]); } }
await browser.close();
