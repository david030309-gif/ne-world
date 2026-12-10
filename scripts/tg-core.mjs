// Shared Telegram-post rules for Ne Globus. Used by BOTH the GitHub bot (scripts/update-posts.mjs, with cheerio)
// and the browser (live/tg-live.mjs, with DOMParser), so a post looks the same whichever way it arrives.
// No AI: titles come from the first line of the post, categories from fixed keyword rules.

export const CHANNELS = [
  { key: 'ch', channel: 'golosswiss', keep: 40 },
  { key: 'uk', channel: 'NeMyfair', keep: 40 },
  { key: 'eho', channel: 'ehochweiz', keep: 30 },
];

const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}\u{20E3}]/gu;
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Russian typography: a hyphen with a space before it between words («тебя -переходи», «A1 - закрыта») becomes « — »
export const typo = s => s.replace(/(\d) +[-–] +(\d)/g, '$1–$2').replace(/(\S) +[-–] *(?=[A-Za-zА-Яа-яЁё«"0-9])/g, '$1 — ');
export const clean = s => typo(s.replace(EMOJI, '').replace(/[ \t ]+/g, ' ').replace(/^[\s|•·\-–—:]+|[\s|•·\-–—]+$/g, '').trim());
// sentences: split only where a new sentence starts (punctuation, space, capital/digit/quote), never inside
// «ST.1», «PJ.2.1», «кв.», «т.е.», initials and the like (review 02.12.2026)
const ABBR = /(?:^|[\s(«])(?:кв|г|гг|ул|им|ст|т\.\s?е|т\.\s?д|т\.\s?п|т|млн|млрд|тыс|руб|см|др|пр|св|напр|проф|англ|нем|фр|итал|ок|прим|[A-ZА-ЯЁ])$/;
export const sentences = t => {
  t = String(t).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const out = []; let start = 0, m; const re = /[.!?…]+(?=\s+[«"„(]?[А-ЯЁA-Z0-9]|\s*$)/g;
  while ((m = re.exec(t))) {
    if (m[0] === '.' && ABBR.test(t.slice(start, m.index))) continue;
    const end = m.index + m[0].length; out.push(t.slice(start, end).trim()); start = end;
  }
  if (t.slice(start).trim()) out.push(t.slice(start).trim());
  return out.filter(Boolean);
};
const unent = s => s.replace(/&amp;(?=(?:amp|lt|gt|quot|#\d+);)/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
/** Paragraph clean-up (review 02.12.2026): no reader polls («…?» + «Да / Нет»), no emoji, no paragraph that is only a link,
 *  no double-escaped «&amp;amp;». Mirrored in app.js (tidyParas) for posts already stored. */
const POLL = /^(да|нет|не знаю|затрудняюсь ответить|возможно|скорее да|скорее нет)[.!]?$/i;
const strip = l => l.replace(/<[^>]+>/g, '').replace(EMOJI, '').replace(/\s+/g, ' ').trim();
// a line that is only the channel's signature («Не Альпы», «Ne Mayfair | NEWS», «echoschweiz») is not text
export const SIGN = /^(не\s*альпы|ne\s*alpy|ne\s*m[aа]y?fair(\s*\|\s*news)?|echo\s*schweiz|ehoschweiz|echoschweiz)(\s*(&amp;|&|и)\s*(ne\s*alpy|не\s*альпы))?[.!]?$/i;
export function tidyParas(paras) {
  const out = [];
  for (let p of paras || []) {
    p = p.replace(/&amp;(amp;)+/g, '&amp;').replace(EMOJI, '').replace(/<b>\s*<\/b>/g, '').replace(/[ \t]+(<br>|$)/g, '$1');
    let lines = p.split('<br>');
    if (lines.length >= 2 && POLL.test(strip(lines[lines.length - 1]))) {
      while (lines.length && POLL.test(strip(lines[lines.length - 1]))) lines.pop();
      if (lines.length && /\?$/.test(strip(lines[lines.length - 1]))) lines.pop();
    }
    lines = lines.filter(l => strip(l) && !/^https?:\/\/\S+$/.test(strip(l)) && !SIGN.test(strip(l)));
    if (lines.length) out.push(lines.join('<br>'));
  }
  return out;
}
export function cut(s, n = 78) {
  s = s.replace(/[.\s]+$/, '');
  if (s.length <= n) return s;
  const c = s.slice(0, n); return c.slice(0, Math.max(c.lastIndexOf(' '), n - 12)).replace(/[,;:\s]+$/, '') + '…';
}

// categories (fixed keyword rules, checked in order)
export const CATS = [
  ['Главное за ночь', /за ночь/i],
  ['Транспорт', /поезд|sbb|сбб|метро|tfl|автобус|трамва|аэропорт|рейс|авиа|eurostar|дорог|трасс|пробк|туннел|вокзал|забастовк.*(транспорт|машинист)|swiss\b|easyjet|heathrow|хитроу/i],
  ['Происшествия', /полици|арест|задержа|погиб|пострада|пожар|авари|убий|нападени|ограблен|кокаин|наркотик|суд\b|осуждён|приговор|взрыв|эвакуац|подозрительн/i],
  ['Здоровье', /врач|больниц|nhs|здоровь|вакцин|лекарств|болезн|вирус|грипп|медицин|пациент|аптек/i],
  ['Экономика', /франк|фунт|банк|цен[аыу]|инфляц|налог|зарплат|аренд|ипотек|бюджет|компани|рынок|акци|млрд|млн|экономик|магазин|coop|migros|tesco|работ[уа] |вакансии|пенси/i],
  ['Политика', /правительств|парламент|министр|выбор|референдум|голосован|совет|партия|премьер|санкци|закон/i],
  ['Спорт', /футбол|хоккей|теннис|матч|чемпионат|олимпи|лыж|гонк|спорт|премьер-лиг/i],
  ['Афиша', /концерт|фестиваль|выставк|музе|кино|фильм|сериал|театр|ярмарк|рождественск|шоу\b|top gear/i],
  ['Мир', /росси|украин|сша|трамп|европ|ес\b|китай|израил|германи|франци/i],
];
export const catOf = t => (CATS.find(([, re]) => re.test(t)) || ['Общество'])[0];
export const bgUrl = st => ((st || '').match(/background-image:\s*url\(['"]?([^'")]+)/) || [])[1] || null;
const views = v => { v = (v || '').trim().replace(',', '.'); const n = parseFloat(v) || 0; return Math.round(/k/i.test(v) ? n * 1000 : /m/i.test(v) ? n * 1e6 : n); };

/**
 * One message, already pulled out of the t.me/s page by an adapter:
 * { num, service, lines[], hasMedia, photoStyle, thumbStyle, padStyle, video, datetime, viewsText, dur }
 * Returns the parsed post, or null when it is not news (ads, announcements, signature-only, no text).
 */
export function fromMessage(m, channel) {
  if (!m.num || m.service) return null;
  const raw = m.lines;
  const blocks = []; let cur = [];
  for (const l of raw) { if (!l.trim()) { if (cur.length) blocks.push(cur); cur = []; } else cur.push(l); }
  if (cur.length) blocks.push(cur);
  const sig = new RegExp(`t\\.me/${channel}|подпис(аться|ывайтесь)|прислать новость|^\\s*(ne alpy|ne mayfair|nemyfair|ehoschweiz|ehochweiz|eho|ехо|эхо)\\b`, 'i');
  const kept = blocks.filter(b => !(b.length <= 2 && b.every(l => sig.test(l) || !clean(l))));
  if (!kept.length && !m.hasMedia) return null;
  const first = kept.length ? kept[0] : [];
  let title = clean(first[0] || '');
  const restFirst = first.slice(1).map(clean).filter(Boolean);
  { const g = (first[0] || '').match(/^\s*(\S.{13,138}?\S)[ \u00a0]{2,}(\S[\s\S]*)$/);   // headline and text glued with a double space
    if (g && !restFirst.length) { title = clean(g[1]); restFirst.unshift(clean(g[2])); } }
  if (title.length > 120) { const s = sentences(title); if (s.length > 1 && s[0].length >= 20 && s[0].length <= 140) { title = s[0]; restFirst.unshift(s.slice(1).join(' ')); } }
  const paras = [...(restFirst.length ? [restFirst.map(esc).join('<br>')] : []),
    ...kept.slice(1).map(b => b.map(clean).filter(Boolean).map(esc).join('<br>')).filter(Boolean)];
  if (!title && paras.length) title = cut(paras.shift().replace(/<br>/g, ' '), 90);
  if (!title) return null;   // picture without any text: nothing to show as news
  const all = [title, ...paras].join(' ');
  if (/вход за репост|розыгрыш|^друзья[,!]|небольшой анонс/i.test(all)) return null;   // channel announcements: not news, not ads
  const ad = AD_RE.test(all + ' ' + raw.join(' '));   // whole text, signature included: «Ne Alpy ⛰️ | на правах рекламы» is the last line, cut above as a signature   // paid posts are kept, flagged ad:true: the site shows them in the ad slot, never in the news feed
  const pad = parseFloat((m.padStyle || '').match(/padding-top:\s*([\d.]+)%/)?.[1] || 0);
  return {
    num: m.num, date: m.datetime || new Date().toISOString(), views: views(m.viewsText),
    title, paras, img: bgUrl(m.photoStyle) || bgUrl(m.thumbStyle), ar: pad ? +(100 / pad).toFixed(3) : null,
    video: !!m.video, dur: (m.dur || '').trim(),
    urgent: /‼|❗|⚡|🚨|срочно/i.test(raw.slice(0, 2).join(' ')),
    sub: /^от подписчик/i.test(title), whole: raw.join(' '), ad,
  };
}

/** Paid-post markers. Keep in sync with AD_RE in index.html. */
export const AD_RE = /на\s+правах\s+рекламы|#?реклама|erid|партн[её]рск(ий|ая) материал|промокод|резервация стол|билеты уже ждут|переходи(те)? и забира|забирай(те)? сво[йи]|купить билеты|билеты по ссылке|karabas\.|ticketmaster\.|eventbrite\./i;

/** Turn a parsed post into the shape stored in posts.json. `img` = saved path (bot) or the Telegram CDN url (browser). */
export function toPost(p, key, channel, img) {
  const id = `${key}-${p.num}`, text = `${p.title} ${p.whole}`;
  const post = { id, tg: `https://t.me/${channel}/${p.num}`, date: p.date, views: p.views, title: p.title, paras: p.ad ? p.paras : tidyParas(p.paras) };
  if (p.ad) return Object.assign(post, { ad: true, img: img || null, ar: p.ar || null });
  if (key === 'eho') return Object.assign(post, { video: p.video, dur: p.dur, urgent: p.urgent, sub: p.sub, ...(img ? { img, ar: p.ar || 1.25 } : {}) });
  const cat = catOf(text);
  return Object.assign(post, { bullets: sentences(unent(post.paras.join(' '))).filter(s => s.length >= 25 && s.length <= 110 && !/^[\d,;:)–—-]/.test(s)).slice(0, 3),   // whole sentences only, never cut with «…»
    cat, img, video: p.video,
    digest: cat === 'Главное за ночь', london: key === 'uk' && /лондон|london|tfl|метро|темз|хитроу|heathrow/i.test(text), urgent: p.urgent });
}
