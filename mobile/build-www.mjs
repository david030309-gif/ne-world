// Builds mobile/www from the site files: the interface is packed into the app, live data stays on the site (see native.js).
import fs from 'fs'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const WWW = path.resolve(ROOT, 'mobile/www');
fs.rmSync(WWW, { recursive: true, force: true }); fs.mkdirSync(WWW, { recursive: true });
const copy = (rel) => { const s = path.join(ROOT, rel); if (!fs.existsSync(s)) return; fs.cpSync(s, path.join(WWW, rel), { recursive: true }); };
// files and folders the interface needs offline
['app.css', 'app.js', 'i18n.js', 'd3.min.js', 'topojson-client.min.js', 'world-110m.json', 'og.jpg',
 'leaflet', 'live', 'icons', 'brand', 'video', 'img/earth',
 'map/ch-cantons.json', 'map/outline-ch.json', 'map/outline-il.json', 'map/outline-uk.json', 'map/thames.json', 'map/uk.json', 'map/uk-core.mjs', 'map/ch.jpg'
].forEach(copy);
for (const f of fs.readdirSync(ROOT)) if (/^logo-.*\.(webp|png)$/.test(f)) copy(f);
fs.rmSync(path.join(WWW, 'brand/src'), { recursive: true, force: true });
// index.html: native shell first, full-screen layout under the notch, no service worker
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
html = html.replace(/<link rel="manifest"[^>]*>\s*/g, '');
const first = html.search(/<script\b/);
html = html.slice(0, first) + '<script src="native.js"></script>\n' + html.slice(first);
fs.writeFileSync(path.join(WWW, 'index.html'), html);
fs.copyFileSync(path.join(ROOT, 'mobile/native.js'), path.join(WWW, 'native.js'));
let js = fs.readFileSync(path.join(WWW, 'app.js'), 'utf8');
js = js.replace("if('serviceWorker' in navigator)addEventListener", "if(!window.NW_NATIVE&&'serviceWorker' in navigator)addEventListener");
fs.writeFileSync(path.join(WWW, 'app.js'), js);
// the app shows the live site (capacitor.config.json server.url); this page shows only when there is no internet
fs.writeFileSync(path.join(WWW, 'offline.html'), `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Glob</title>
<style>html,body{height:100%;margin:0;background:#0B0B0C;color:#F2F1ED;font:17px/1.45 -apple-system,system-ui,sans-serif}main{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}
img{height:64px;margin-bottom:28px}h1{font:600 24px -apple-system,system-ui;margin:0 0 10px}p{margin:0 0 28px;color:#b8b6b0}button{font:600 17px -apple-system,system-ui;background:#F2F1ED;color:#0B0B0C;border:0;border-radius:4px;padding:14px 26px}</style></head>
<body><main><img src="brand/glob-mark.webp" alt=""><h1>Нет подключения к интернету</h1><p>Glob покажет свежие новости, как только связь появится.</p>
<button onclick="location.href='https://david030309-gif.github.io/ne-world/'">Обновить</button></main>
<script>addEventListener('online',()=>location.href='https://david030309-gif.github.io/ne-world/')</script></body></html>`);
const size = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log('mobile/www ready:', (size(WWW) / 1e6).toFixed(1), 'MB');
