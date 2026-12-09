// Builds one static HTML page per article (ch/1116/index.html, mc/49/index.html …) from the site's data,
// so a link shared in Telegram or WhatsApp shows a proper preview (title, text, photo), plus sitemap.xml and robots.txt.
// The app itself keeps working with the old hash links (#ch-1116). No dependencies; run: node scripts/build-pages.mjs
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { tidyParas } from './tg-core.mjs';   // same clean-up as the app: no polls, emoji, link-only lines

const BASE = 'https://david030309-gif.github.io/ne-world/';
const SRC = [
  ['ch', 'data/ch.json', null, { name: 'Ne Alpy', in: 'Швейцарии', tz: 'Europe/Zurich', logo: 'logo-ch.webp' }],
  ['uk', 'data/uk.json', null, { name: 'Ne Mayfair', in: 'Британии', tz: 'Europe/London', logo: 'logo-uk.webp' }],
  ['eho', 'data/eho.json', null, { name: 'ehoschweiz', in: 'ehoschweiz', tz: 'Europe/Zurich', logo: 'logo-ch.webp', back: 'ch-dvizh', backText: 'Весь «Движ»', acc: 'ch' }],
  ['mc', 'lazurka.json', 'mc', { name: 'Ne Lazurka', in: 'Монако и Ниццы', tz: 'Europe/Monaco', logo: 'logo-mc-head.webp' }],
  ['il', 'shabbat.json', 'il', { name: 'Ne Shabbat', in: 'Израиля', tz: 'Asia/Jerusalem', logo: 'logo-il.webp' }],
  ['ae', 'habibi.json', 'ae', { name: 'Ne Habibi', in: 'ОАЭ', tz: 'Asia/Dubai', logo: 'logo-ae.webp' }],
];
const AD_RE = /#?реклама|erid|партн[её]рск(ий|ая) материал|промокод|резервация стол|билеты уже ждут|переходи(те)? и забира|забирай(те)? сво[йи]|купить билеты|билеты по ссылке|karabas\.|ticketmaster\.|eventbrite\./i;
const isAd = p => !p.src && (p.ad || AD_RE.test(p.title + ' ' + (p.paras || []).join(' ')));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// only <b>, <strong>, <i>, <em>, <br> and http(s) links survive in article text
const safe = h => String(h).replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (t, n, a) => { n = n.toLowerCase(); if (!/^(b|strong|i|em|br|a)$/.test(n)) return ''; if (t[1] === '/') return `</${n}>`; if (n === 'br') return '<br>'; if (n !== 'a') return `<${n}>`; const u = (a.match(/href\s*=\s*"(https?:\/\/[^"]+)"/i) || [])[1]; return u ? `<a href="${u}" rel="noopener">` : '<a>'; });
const plain = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const date = (iso, tz) => new Date(iso).toLocaleString('ru-RU', { timeZone: tz, day: 'numeric', month: 'long', year: 'numeric' });   // date only, no time (David, 30.11.2026)
const hm = (iso, tz) => new Date(iso).toLocaleTimeString('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit' });
const FOOT = `<footer class="foot"><nav aria-label="О сайте"><a href="../../about.html">О проекте</a><a href="../../contacts.html">Контакты</a><a href="../../ads.html">Реклама в Ne Globus</a><a href="../../privacy.html">Конфиденциальность</a><a href="../../impressum.html">Импрессум</a></nav><span>Ne Globus · Alpine Media Group</span></footer>`;
const THEME = `<script>try{const t=localStorage.getItem('nwTheme');if(t?t==='light':matchMedia('(prefers-color-scheme: light)').matches)document.documentElement.classList.add('lt')}catch(e){}</script>`;

function page(key, p, m) {
  const id = p.id, num = id.split('-')[1], url = `${BASE}${key}/${num}/`;
  const title = plain(p.title), desc = plain((p.bullets || []).find(b => !/…$/.test(b)) || p.paras?.[0] || '').slice(0, 180);
  const img = p.img && !String(p.img).startsWith('data:') && !/^https?:/.test(p.img) ? BASE + p.img : p.img && /^https?:/.test(p.img) ? p.img : BASE + 'og.jpg';
  const back = m.back || key, backText = m.backText || `Все новости ${m.in}`;
  const src = p.src ? `<a class="src" href="${esc(p.src.url)}" rel="noopener">Источник: ${esc(p.src.name)} ↗</a>` : (p.tg && key === 'eho' ? `<a class="src" href="${esc(p.tg)}" rel="noopener">Читать в Telegram ↗</a>` : '');
  return `<!DOCTYPE html>
<html lang="ru" data-r="${m.acc || key}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ${esc(m.name)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Ne Globus">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="ru_RU">
<meta property="article:published_time" content="${esc(p.date)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="../../icons/favicon-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,700&family=Onest:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../page.css">
${THEME}
</head>
<body>
<header class="phd"><a class="plogo" href="../../#${key === 'eho' ? 'ch' : key}"><img src="../../${m.logo}" alt="" width="40" height="30">${esc(key === 'eho' ? 'Ne Alpy' : m.name)}</a><a class="pall" href="../../#globe">Все страны</a></header>
<main class="art" id="main">
<a class="backl" href="../../#${back}">← ${esc(backText)}</a>
<span class="kick">${p.urgent ? 'Срочно' : esc(p.cat || 'Движ')}</span>
<h1>${esc(p.title)}</h1>
<p class="ameta">${date(p.date, m.tz)} · ${esc(p.src ? p.src.name : m.name)}</p>
${p.img && !String(p.img).startsWith('data:') ? `<figure class="afig"><img src="${/^https?:/.test(p.img) ? esc(p.img) : '../../' + esc(p.img)}" alt="" width="1200" height="800">${p.credit ? `<figcaption class="cred">Фото: <a href="${esc(p.credit.url)}">${esc(p.credit.by)}</a>, ${esc(p.credit.lic)} · Wikimedia Commons</figcaption>` : ''}</figure>` : ''}
<div class="body">${(p.src || p.ad ? (p.paras || []) : tidyParas(p.paras)).map(x => `<p>${safe(x)}</p>`).join('\n')}</div>
<p class="asrc">${src}</p>
<p><a class="btn" href="../../#${id}">Открыть в Ne Globus</a></p>
</main>
${FOOT}
</body>
</html>
`;
}

const urls = [BASE, ...['about', 'contacts', 'ads', 'privacy', 'impressum'].map(n => `${BASE}${n}.html`)];
let n = 0;
for (const [key, file, wrap, m] of SRC) {
  let list;
  try { const j = JSON.parse(await readFile(file, 'utf8')); list = wrap ? j[wrap] : j; } catch (e) { console.log('skip', file, e.message); continue; }
  if (!Array.isArray(list)) continue;
  const keep = new Set();
  for (const p of list) {
    if (!p || !p.id || isAd(p) || p.cat === 'Служебное') continue;   // channel service posts (cats.json) get no page
    const num = p.id.split('-')[1]; if (!/^\d+$/.test(num)) continue;
    keep.add(num);
    await mkdir(`${key}/${num}`, { recursive: true });
    await writeFile(`${key}/${num}/index.html`, page(key, p, m));
    urls.push(`${BASE}${key}/${num}/`); n++;
  }
  // pages of posts that are gone from the data are removed
  try { for (const d of await readdir(key)) if (/^\d+$/.test(d) && !keep.has(d)) await rm(`${key}/${d}`, { recursive: true, force: true }); } catch (e) { }
}
await writeFile('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
console.log('article pages:', n);
