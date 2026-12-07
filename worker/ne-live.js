// Ne Globus live relay — a Cloudflare Worker (free plan). Secrets: TOMTOM_KEY (Israel roads).
// The app cannot read t.me pages directly (the browser blocks cross-site reads), so this worker fetches the
// PUBLIC preview page of our channels and hands it to the app with permission to read it.
// No tokens, no logins, nothing stored. Each channel is fetched from Telegram at most once every 20 seconds.
//
// Deployed automatically with the site by Cloudflare from this repository (wrangler.jsonc): https://ne-world.david030309.workers.dev/?c=golosswiss
// Manual alternative: Cloudflare dashboard → Workers & Pages → Create → Worker → name it "ne-live" → Deploy →
// Edit code → replace everything with this file → Deploy. Then send the worker address (…workers.dev) to Claude.

const CHANNELS = ['golosswiss', 'NeMyfair', 'ehochweiz'];   // only our channels, nothing else can be fetched
const FRESH_SECONDS = 20;

export default {
  async fetch(request, env, ctx) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(request.url);
    // Nice buses and trams, live positions (open data Lignes d'Azur, etalab-2.0). Fixed URL only, cached 15 s.
    if (url.searchParams.get('t') === 'nice') {
      const cache = caches.default, key = new Request('https://ne-live.cache/nice-vp');
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'application/octet-stream', 'x-ne-live': 'cache' } });
      const r = await fetch('https://www.data.gouv.fr/api/1/datasets/r/5f571595-aef1-480f-acde-b9315d9f5f3b', { redirect: 'follow', headers: { 'User-Agent': 'Ne Globus live relay' } });
      if (!r.ok) return new Response('feed ' + r.status, { status: 502, headers: cors });
      const buf = await r.arrayBuffer();
      ctx.waitUntil(cache.put(key, new Response(buf.slice(0), { headers: { 'content-type': 'application/octet-stream', 'Cache-Control': 'public, max-age=15' } })));
      return new Response(buf, { headers: { ...cors, 'content-type': 'application/octet-stream', 'x-ne-live': 'fresh' } });
    }
    // Israel trains, live positions: open data of the Israeli Ministry of Transport (SIRI) as republished by the
    // Open Bus project of Hasadna (open-bus-stride-api.hasadna.org.il, no key). Only Israel Railways (operator 2),
    // newest position per train, line names from the same API. Cached 30 s, so Hasadna sees at most 2 requests a minute.
    // Israel weather warnings: the official RSS of the Israel Meteorological Service (ims.gov.il, open, English edition).
    // Parsed to JSON, cached 10 minutes.
    if (url.searchParams.get('t') === 'ilwarn') {
      const cache = caches.default, key = new Request('https://ne-live.cache/il-warn');
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'cache' } });
      const r = await fetch('https://ims.gov.il/sites/default/files/ims_data/rss/alert/rssAlert_general_country_en.xml', { headers: { 'User-Agent': 'Ne Globus live relay' } });
      if (!r.ok) return new Response('ims ' + r.status, { status: 502, headers: cors });
      const xml = await r.text(), un = t => (t || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => {
        const g = n => { const x = m[1].match(new RegExp('<' + n + '>([\\s\\S]*?)</' + n + '>')); return x ? un(x[1]) : ''; };
        return { t: g('title'), d: g('description'), at: g('pubDate') };
      });
      const out = JSON.stringify({ at: new Date().toISOString(), w: items });
      ctx.waitUntil(cache.put(key, new Response(out, { headers: { 'content-type': 'application/json', 'Cache-Control': 'public, max-age=600' } })));
      return new Response(out, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'fresh' } });
    }
    // Israel roads: jams, accidents, closures from TomTom Traffic (Incident Details v5). Needs the free TomTom key as the
    // worker secret TOMTOM_KEY (Cloudflare → Workers → ne-world → Settings → Variables and Secrets); the key is never in
    // the repository. TomTom allows at most 10,000 km² per request, so Israel is asked in 6 boxes; cached 15 minutes
    // (≈ 580 requests a day at most, inside the free plan).
    if (url.searchParams.get('t') === 'ilroads') {
      if (!env.TOMTOM_KEY) return new Response(JSON.stringify({ need: 'key' }), { status: 503, headers: { ...cors, 'content-type': 'application/json' } });
      const cache = caches.default, key = new Request('https://ne-live.cache/il-roads');
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'cache' } });
      const BOX = ['34.2,31.4,35.05,32.3', '35.0,31.4,35.6,32.3', '34.6,32.3,35.45,33.3', '35.4,32.5,35.9,33.35', '34.3,30.7,35.4,31.4', '34.8,29.45,35.2,30.2'];
      const F = '{incidents{type,geometry{type,coordinates},properties{id,iconCategory,magnitudeOfDelay,events{description,code},from,to,length,delay,roadNumbers}}}';
      const seen = new Set(), list = [];
      for (const b of BOX) {
        try {
          const q = await fetch(`https://api.tomtom.com/traffic/services/5/incidentDetails?key=${env.TOMTOM_KEY}&bbox=${b}&fields=${encodeURIComponent(F)}&language=en-GB&timeValidityFilter=present`);
          if (!q.ok) continue;
          for (const i of (await q.json()).incidents || []) {
            const p = i.properties || {}; if (seen.has(p.id)) continue; seen.add(p.id);
            const c = i.geometry && i.geometry.coordinates; if (!c) continue;
            const pt = i.geometry.type === 'Point' ? c : c[Math.floor(c.length / 2)];
            list.push({ ll: [+pt[1].toFixed(5), +pt[0].toFixed(5)], k: p.iconCategory, m: p.magnitudeOfDelay, e: (p.events || []).map(x => x.description).filter(Boolean),
              r: (p.roadNumbers || []).join(' / '), f: p.from || '', to: p.to || '', d: p.delay || 0, len: p.length || 0 });
          }
        } catch (e) {}
      }
      const out = JSON.stringify({ at: new Date().toISOString(), i: list });
      ctx.waitUntil(cache.put(key, new Response(out, { headers: { 'content-type': 'application/json', 'Cache-Control': 'public, max-age=900' } })));
      return new Response(out, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'fresh' } });
    }
    if (url.searchParams.get('t') === 'iltrains') {
      const cache = caches.default, key = new Request('https://ne-live.cache/il-trains');
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'cache' } });
      const B = 'https://open-bus-stride-api.hasadna.org.il', H = { 'User-Agent': 'Ne Globus live relay (ne-world.david030309.workers.dev)' };
      const now = Date.now(), from = new Date(now - 90e3).toISOString();
      const r = await fetch(`${B}/siri_vehicle_locations/list?limit=6000&recorded_at_time_from=${encodeURIComponent(from)}`, { headers: H });
      if (!r.ok) return new Response('stride ' + r.status, { status: 502, headers: cors });
      const all = await r.json(), last = {};
      for (const v of all) {
        if (v.siri_route__operator_ref !== 2 || v.lat == null) continue;
        const t = Date.parse(v.recorded_at_time); if (!(t > now - 6 * 60e3 && t < now + 6e5)) continue;
        const id = v.siri_ride__vehicle_ref || v.siri_ride__journey_ref || String(v.id);
        if (!last[id] || Date.parse(last[id].recorded_at_time) < t) last[id] = v;
      }
      // line names (Hebrew «from<->to»), cached for 6 hours
      const nkey = new Request('https://ne-live.cache/il-train-lines'); let names = {};
      const nh = await cache.match(nkey);
      if (nh) names = await nh.json(); else {
        try { const d = new Date(now).toISOString().slice(0, 10);
          const g = await (await fetch(`${B}/gtfs_routes/list?limit=1000&operator_refs=2&date_from=${d}&date_to=${d}`, { headers: H })).json();
          for (const x of g) names[x.line_ref] = x.route_long_name || '';
          ctx.waitUntil(cache.put(nkey, new Response(JSON.stringify(names), { headers: { 'content-type': 'application/json', 'Cache-Control': 'public, max-age=21600' } })));
        } catch (e) {}
      }
      const out = JSON.stringify({ at: new Date(now).toISOString(), v: Object.entries(last).map(([id, v]) => ({
        id, lat: +v.lat.toFixed(5), lng: +v.lon.toFixed(5), b: v.bearing, s: v.velocity, at: v.recorded_at_time, l: names[v.siri_route__line_ref] || '' })) });
      ctx.waitUntil(cache.put(key, new Response(out, { headers: { 'content-type': 'application/json', 'Cache-Control': 'public, max-age=30' } })));
      return new Response(out, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'fresh' } });
    }
    // The video of one post of our channels, so the app can play it in its own player: Telegram's public embed
    // page of that post (t.me/<channel>/<num>?embed=1) carries a direct link to the video file on Telegram's CDN.
    // We return only that link and the poster as JSON; the video itself streams from Telegram, not through here.
    // Telegram leaves the link out for very large videos: then {src:null} and the app opens the post in Telegram.
    const vq = url.searchParams.get('v') || '';
    const vm = /^([A-Za-z0-9_]+)\/(\d{1,7})$/.exec(vq);
    if (vm && CHANNELS.includes(vm[1])) {
      const cache = caches.default, key = new Request(`https://ne-live.cache/v/${vm[1]}/${vm[2]}`);
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'cache' } });
      const r = await fetch(`https://t.me/${vm[1]}/${vm[2]}?embed=1&mode=tme`, { headers: { 'User-Agent': 'Mozilla/5.0 (Ne Globus live relay)', 'Accept-Language': 'ru' } });
      if (!r.ok) return new Response(JSON.stringify({ src: null }), { status: 502, headers: { ...cors, 'content-type': 'application/json' } });
      const html = await r.text(), un = t => t.replace(/&amp;/g, '&');
      const v = /<video[^>]+src="([^"]+)"/.exec(html);
      const th = /tgme_widget_message_(?:video|roundvideo)_thumb[^>]*background-image:url\('([^']+)'\)/.exec(html);
      const out = JSON.stringify({ src: v ? un(v[1]) : null, poster: th ? un(th[1]) : null, round: /tgme_widget_message_roundvideo/.test(html) });
      ctx.waitUntil(cache.put(key, new Response(out, { headers: { 'content-type': 'application/json', 'Cache-Control': 'public, max-age=600' } })));
      return new Response(out, { headers: { ...cors, 'content-type': 'application/json', 'x-ne-live': 'fresh' } });
    }
    const channel = url.searchParams.get('c') || '';
    if (!CHANNELS.includes(channel)) {
      // Deployed together with the site (wrangler.jsonc): everything that is not a relay request is the site itself.
      if (env && env.ASSETS) return env.ASSETS.fetch(request);
      return new Response(JSON.stringify({ ok: true, channels: CHANNELS }), { headers: { ...cors, 'content-type': 'application/json' } });
    }
    const cache = caches.default;
    const key = new Request(`https://ne-live.cache/${channel}`);
    let hit = await cache.match(key);
    if (hit) return new Response(hit.body, { headers: { ...cors, 'content-type': 'text/html; charset=utf-8', 'x-ne-live': 'cache' } });
    const res = await fetch(`https://t.me/s/${channel}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Ne Globus live relay)', 'Accept-Language': 'ru' },
    });
    if (!res.ok) return new Response(`telegram ${res.status}`, { status: 502, headers: cors });
    const html = await res.text();
    const out = new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'Cache-Control': `public, max-age=${FRESH_SECONDS}` } });
    ctx.waitUntil(cache.put(key, out.clone()));
    return new Response(html, { headers: { ...cors, 'content-type': 'text/html; charset=utf-8', 'x-ne-live': 'fresh' } });
  },
};
