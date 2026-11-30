# Ne World — notes for Claude (and for people)

**Ne Globus** (renamed from Ne World on 28.11.2026; the repository and URL keep the old `ne-world` name) is a Russian-language news site and installable app for the AMG Telegram channels. You pick a country on a 3D globe and get that country's news feed.
Live site: https://david030309-gif.github.io/ne-world/ (GitHub Pages; it deploys automatically on every push to `main`, in about 1 minute).

Owner: David. Anyone else editing the site (for example David's brother) works through this repository.
The site is in Russian, and David writes in Russian and English.

## Channels
| Key | Channel | Telegram | Status |
|---|---|---|---|
| `ch` | Ne Alpy 🇨🇭 | t.me/golosswiss | live |
| `uk` | Ne Mayfair 🇬🇧 | t.me/NeMyfair | live |
| `eho` | ehoschweiz (youth CH, "Движ" tab) | t.me/ehochweiz | live |
| `de` | Ne Kaputt 🇩🇪 (was Ne Ordnung until 29.11.2026) | — | coming soon |
| `fr` | Ne Provence 🇫🇷 | — | coming soon |
| `mc` | Ne Lazurka 🇲🇨 (Monaco + Nice) | — (site only) | live since 28.11.2026 |
| `il` | Ne Shabbat 🇮🇱 (Israel) | — (site only) | live since 30.11.2026 |
Planned later: Ne Zhabka 🇵🇱 (logo in `brand/`, not on the site yet). The Israel channel was Ne Shalom, then Ne Kosher; since 28.11.2026 it is **Ne Shabbat** (Ne Kosher could be read the wrong way).

## Files
- **Redesign (30.11.2026, branch `redesign`):** the app is now three files.
  - `index.html`: head, meta and Open Graph tags, and the markup. A small inline script sets the theme before first paint and starts downloading the open country's data early (`window.__pre`).
  - `app.css`: the design system. Literata + Onest only; one accent per country (`:root[data-r=..]`); light theme `:root.lt`; hairline lists, corners 0–4 px, no shadows except the open country menu; map pages stay dark (`:root.lt.onmap`).
  - `app.js`: all logic (loaded with `defer`).
  - Routing uses the hash: `#globe`, `#ch`, `#uk`, `#ch-dvizh`, `#ch-1107` (article), `#eho-NNN` (Движ article), `#ch-map`, `#uk-map`, `#mc-map`.
  - The `R` / regions config holds the live channels (`files` = their data files, `tag`, `desc`, `in`). `NEXT` holds the coming-soon channels.
  - The globe is a canvas (d3 + topojson, bundled), only `world-110m.json` is loaded (`world.json` is no longer used). It does not spin on its own. The mouse wheel scrolls the page: zoom is Ctrl/⌘ + wheel, pinch, or the +/− buttons. Dots for the countries; a label only on hover/focus of the dot or of the matching row in the list beside it.
- Design docs: `docs/design-rules.md` (measured rules from Meduza, FT, Monocle, NZZ), `docs/directions/` (the two test directions), `docs/screenshots/` (before/after/compare), `docs/images-to-replace.md`, `PROGRESS.md`.
- `posts.json`: the bot's store of posts for `ch`, `uk` and `eho`. The bot (`scripts/update-posts.mjs`) also writes `data/ch.json`, `data/uk.json`, `data/eho.json`: **the site loads only these per-country files**, and only when that country is opened (`loadRegion`, `cache:'no-cache'` so unchanged files come back as 304). Don't rewrite them by hand unless you have to.
- `lazurka.json`: Ne Lazurka (`mc`) posts. This region has **no Telegram channel**: posts are written straight for the site, in Russian, in our own words, each with `src:{name,url}` linking to the source (no copied photos, `img:null`, the logo shows instead). Cities `Монако`/`Ницца` are chips. A scheduled Claude task updates it twice a day from the sources listed in `docs/HISTORY.md`; it also drops past events and keeps ~60 posts. The Telegram bot never touches this file. Region config: `R.mc` with `site:true`, `channel:null`, `cities`. Extra post fields: `pic` (Commons search phrase or exact `File:…`), `geo` [lat,lng], `place`, `start`/`end` ISO for events, `credit` (filled by the photo bot).
- `shabbat.json`: Ne Shabbat (`il`) posts, same rules and fields as `lazurka.json` (site only, Russian, own words, `src` link, `pic`/`geo`/`place`). Region config `R.il` (`cities`: Тель-Авив, Иерусалим, Хайфа). Both files are loaded by `loadSite` (`SITE_FILES`). A scheduled Claude task updates it twice a day. Its hero (`HERO.il`) shows the Hebrew date and the Shabbat line (`shabbatLine`, `loadShabbat`: candle lighting Jerusalem sunset −40, Tel Aviv −20, end ≈ sunset +40, from Open-Meteo) and Hanukkah (`HANUKKAH` table, add new years there). No map yet (`MAPS.il` absent, so no «Карта»). Look: `#feedview[data-r=il]`.
- Ne Lazurka photos: `scripts/lazurka-photos.mjs` + `.github/workflows/lazurka-photos.yml` run on every push to `lazurka.json` or `shabbat.json` (list `SITES` in the script): for each post with `pic` and no `img` they pick a free-licensed (CC BY / BY-SA / CC0 / PD) landscape photo on Wikimedia Commons, save `img/<key>/<id>.jpg` and write the credit (shown under the photo in the article). To swap a bad photo: set `img:null`, delete `credit` and the jpg, change `pic`, push.
- Ne Lazurka look and map (`/* Ne Lazurka */` in `index.html`): video hero (`video/mc.mp4`) with live weather, the «Движ» strip of upcoming events, and `#mc-map` «Лазурка Live»: Leaflet (bundled in `leaflet/`) on OpenStreetMap tiles darkened with a CSS filter (`.osmdark`, detailed down to streets, no key), Russian district labels (`MCD`), Nice trams/buses live (`mcTransit`: worker `?t=nice` relays the open Lignes d'Azur GTFS-RT vehicle positions, decoded in the browser by `pbVehicles`, every 20 s; tram lines and route names from `map/nice-transit.json`, rebuilt weekly by `scripts/nice-transit.mjs` / `nice-transit.yml`), air quality and UV, event pins with dates (red pulsing = happening now), news dots, filters, Monaco/Nice jump, live weather and sea temperature from Open-Meteo (no key).
- «<Country> сейчас» band on top of each feed (`HERO`, `heroTop`, `nowBand`; Lazurka `mcTop`): a still photo `video/<key>.jpg` with a dark overlay, weather for 3 cities or the reader's own place («Выбрать свой город»: list, search or geolocation via OpenStreetMap Nominatim, stored in `localStorage.nwCity_<key>`), the live counters and «Открыть карту». Lazurka's upcoming events strip (`mcEventsStrip`) comes after the top news.
- Per-country look: only the accent colour changes (`--acc`: CH red, UK blue, Lazurka gold, Israel light blue), plus the logo. The old glows and signature lines under the header were removed in the redesign.
- Type: Literata for headlines and article text, Onest for everything else. Kicker above headlines: 12 px caps «ЭКОНОМИКА · 12:48». Article text 20 px (19 on phones) in a 680 px column.
- Light theme: the whole site (globe too) follows the phone (`prefers-color-scheme`); the sun/moon `#themeBtn` overrides it (`localStorage.nwTheme`). Map pages stay dark.
- Navigation: no floating buttons. The country switcher (flag + name, top left) opens a menu with all countries and «Все страны на глобусе»; articles have «← Все новости …» at the top; the browser back button restores the page and scroll position (`NAV`). On phones the tabs and rubric row hide on scroll down and come back on scroll up.
- Article end: source link, share row (Telegram, WhatsApp, copy link, `navigator.share`), «Ещё по теме», «Следующая новость». Feeds show 24 items then «Показать ещё», and end with «Другие страны».
- Static article pages: `scripts/build-pages.mjs` (workflow `build-pages.yml`, every 30 min and on pushes of lazurka/shabbat) writes `<key>/<num>/index.html` with its own title, description, `og:image` and canonical link, plus `sitemap.xml` and `robots.txt`. Shared links use these URLs. Styles: `page.css`.
- Trust pages: `about.html`, `contacts.html`, `ads.html`, `privacy.html`, `impressum.html`, templates with `[ЗАПОЛНИТЬ: …]` placeholders for David.
- Ads: Telegram ad posts are stored with `ad:true` (`AD_RE` in `scripts/tg-core.mjs`, mirrored in `app.js`) and never shown in the news feed; the newest one (≤ 14 days) is shown once as a list row with a grey «РЕКЛАМА» kicker (`adRow`). No placeholder; the footer links to «Реклама в Ne Globus» (`ads.html`).
- `hidden.json`: ids of posts that were removed for good (for example `["ch-1101"]`). The bot will never add them back. To remove a post from the site, add its id here and delete it from `posts.json`.
- `img/`: pictures saved by the bot. `eho/`: ehoschweiz media and the giveaway poster.
- `logo-*.png`: logo sources (white on transparent). The site uses `logo-*.webp` (112 px tall, 5–8 KB) and `brand/ne-globus-mark.webp`; in the light theme they are inverted with a CSS filter.
- `map/`:
  - `ch-cantons.json`: Swiss map shapes (cantons, lakes). **The Swiss map is live since 28.11.2026:** the AMG server (DigitalOcean, `nealpy-livemap.timer`, the same job that edits t.me/golosswiss/1094 every 5 min) publishes its `live.json` to a secret gist of `rezniklev341-create` (`CHLIVE` in `index.html`). The browser loads it at start and at :01, :06, :11… (`loadCH` → `chFromLive`), draws `items` as markers and `areas` as SLF avalanche polygons. If the gist fails, the old hard-coded 08:10 data in `MAPS.ch` stays as a fallback. No keys ever go in the site.
  - `uk.json` and `thames.json`: England and London map.
  - `uk-live.json`: bot output for the UK map. Since 28.11.2026 the UK map also reads the AMG server's `live-uk.json` from the same gist (`UKS_URL`, `mergeUKS`): motorways (National Highways, new «Трассы» section + diamond markers) and floods come from there, so they match the Ne Mayfair channel. Tube lines and London roads still come live from TfL in the browser. National Rail is not in the file yet (waiting for Rail Data Marketplace access).
  - `uk-core.mjs`: shared TfL logic (Tube lines and London roads). The browser uses it directly, and so does the bot.
- `scripts/tg-core.mjs`: the shared Telegram-post rules (parsing, titles, ad filter, categories `CATS`, post shape). The bot and the browser both use it; change rules here only. Headline rule: a **bold** opening (`<b>`/`<strong>`) is the title even when Telegram glues the text to it; a headline glued to the text with a double space is split there; an overlong first line (>120 chars) keeps only its first sentence. Typography: `typo()` turns « - » between words into « — » and «10 - 12» into «10–12». Bullets are whole sentences (≤ 110 chars), never cut with «…». The bot also refreshes title/text of posts it already has.
- Live posts: `worker/ne-live.js` is a Cloudflare Worker (David's free Cloudflare account) that relays the public `t.me/s/<channel>` pages with CORS, cached 20 s, only our 3 channels, no tokens. `live/tg-live.mjs` reads it in the browser every 25 s (and when the app comes back to the foreground) and puts brand-new posts on top (`LIVE_RELAY`, `LIVEP`, `mergeLive`, `pollLive` in `index.html`); photos load from Telegram's CDN until the bot archives the post. `LIVE_RELAY` empty = off. For local tests, set `localStorage.nwRelay` to a URL that returns a t.me/s page.
- `scripts/update-posts.mjs`: reads the public pages `t.me/s/<channel>` and adds new posts and photos. It uses no AI: titles come from the first line of the post, and categories come from fixed keyword rules (`CATS`). It skips ads and announcements.
- `scripts/update-uk.mjs`: fetches TfL, Environment Agency floods and Met Office warnings into `map/uk-live.json`, using fixed Russian wording.
- `.github/workflows/update-posts.yml` and `update-map.yml`: scheduled bots that commit as `ne-world-bot`. The GitHub schedule can be slow (roughly hourly at times). To run one by hand: `gh workflow run update-posts.yml`.
- `manifest.webmanifest`, `sw.js`, `icons/`: installable app (PWA). The service worker is network-first, so news is always fresh, and the cache is only an offline fallback. To change the app icon, replace the files in `icons/` (keep the names and sizes: 512, 192, 180 apple-touch, 32) and bump `CACHE` in `sw.js`.
- Opening animation: removed in the redesign (only one motion is kept: the globe turning to the chosen country, then the feed fades in). After 10+ minutes away the page reloads for fresh news.
- `video/`: coming-soon card clips. `video/sources.json` lists Mixkit clip ids per country; pushing a change there runs `.github/workflows/build-videos.yml` (via `scripts/build-videos.sh`), which downloads, cuts and commits `video/<key>.mp4` and `.jpg`. The card shows the logo first, then flies into it and plays the clip; if the clip is missing, the logo stays.
- `docs/HISTORY.md`: project history, every decision David made, logo style rules and the backlog. **Read it first.** When something new is decided, write it there in the same commit.
- `brand/ne-globus-*.png`: the app brand. `ne-globus-icon-1024.png` (app icon: globe, top half meridians, equator = our bar, the channels' inverted landmarks hanging inside the bottom half), `ne-globus-mark.png` (the round mark, used in the intro and the header), `ne-globus-wordmark.png` (NeGlobus over the bar with all channels' landmarks).
- `brand/`: final SVG logos, plus `brand/src/` with the Python generators (fontTools + Montserrat 800, which is included). Example: `cd brand/src && python3 monaco.py`. Render PNGs from the SVGs with a headless browser.

## Rules when editing
1. **Run `git pull --rebase origin main` before every push.** The bots commit every few minutes, so pushing without pulling first gets rejected.
2. Test locally before pushing:
   - Run `python3 -m http.server` and open `http://localhost:8000/#globe`. Check both a desktop width and a phone width (390px).
   - The console should show no JS errors.
3. Follow the design system in `app.css` (no cards, glows, pills, shadows; one accent per country; two fonts). The globe must stay smooth on phones: pinch-zoom uses native touch events, and double-tap resets the zoom.
4. The site has no backend and stores no secrets. Never put API keys or passwords in this repository or in chat. If a key is ever needed, it goes in GitHub → Settings → Secrets.
5. Write commit messages in plain English describing what changed.
