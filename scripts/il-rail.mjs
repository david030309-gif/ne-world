// Builds map/il-rail.json: the operating light rail lines of Tel Aviv and Jerusalem from OpenStreetMap (Overpass API, no key).
// Data © OpenStreetMap contributors (ODbL). Runs weekly from .github/workflows/il-rail.yml.
import { writeFileSync } from 'node:fs';
const Q = '[out:json][timeout:60];relation["route"~"^(light_rail|tram)$"](31.6,34.6,32.9,35.3);out geom;';
const MIRRORS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
// only lines that carry passengers today (red lines); others are added here when they open
const LINES = [
  { m: n => n.includes('תל אביב') && n.includes('האדום'), n: 'Красная линия, Тель-Авив', c: '#e2231a' },
  { m: n => n.includes('ירושלים') && n.includes('האדום'), n: 'Красная линия, Иерусалим', c: '#e2231a' },
];
let j = null;
for (const u of MIRRORS) {
  try { const r = await fetch(u, { method: 'POST', body: 'data=' + encodeURIComponent(Q), headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'ne-globus-bot' } });
    if (r.ok) { j = await r.json(); break } } catch (e) { console.error(u, e.message) }
}
if (!j) { console.error('Overpass unreachable'); process.exit(1) }
const out = LINES.map(l => ({ n: l.n, c: l.c, w: [], seen: new Set() }));
for (const e of j.elements || []) {
  const name = (e.tags && e.tags.name) || '';
  const i = LINES.findIndex(l => l.m(name)); if (i < 0) continue;
  for (const m of e.members || []) {
    if (m.type !== 'way' || !m.geometry || out[i].seen.has(m.ref)) continue; out[i].seen.add(m.ref);
    const pts = m.geometry.map(g => [+g.lat.toFixed(4), +g.lon.toFixed(4)]).filter((p, k, a) => !k || p[0] !== a[k - 1][0] || p[1] !== a[k - 1][1]);
    if (pts.length > 3) out[i].w.push(pts.filter((p, k) => k % 3 === 0 || k === pts.length - 1));
  }
}
const res = out.filter(l => l.w.length).map(({ n, c, w }) => ({ n, c, w }));
if (!res.length) { console.error('no lines found'); process.exit(1) }
// Israel Railways network (main and branch lines inside Israel, no sidings), simplified, for the live-trains layer
const QR = '[out:json][timeout:90];area["ISO3166-1"="IL"][admin_level=2]->.a;way(area.a)["railway"="rail"]["usage"~"^(main|branch)$"]["service"!~"."];out geom;';
let rail = [];
for (const u of MIRRORS) {
  try { const r = await fetch(u, { method: 'POST', body: 'data=' + encodeURIComponent(QR), headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'ne-globus-bot' } });
    if (!r.ok) continue; const jr = await r.json();
    rail = (jr.elements || []).filter(w => w.geometry && w.geometry.length > 1).map(w => {
      const p = w.geometry.map(g => [+g.lat.toFixed(4), +g.lon.toFixed(4)]);
      return p.filter((q, k) => k % 3 === 0 || k === p.length - 1) });
    break } catch (e) { console.error(u, e.message) }
}
writeFileSync('map/il-rail.json', JSON.stringify({ updated: new Date().toISOString(), source: '© OpenStreetMap contributors (ODbL)', lines: res, rail }));
console.log('rail ways:', rail.length);
console.log(res.map(l => l.n + ': ' + l.w.length + ' segments').join('\n'));
