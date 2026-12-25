{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* light theme: the white logos have dark twins (*-lt.webp, made by scripts/logo-light.py) whose flags keep their real colours */
const LG=p=>document.documentElement.classList.contains('lt')&&/\.webp$/.test(p)?p.replace(/\.webp$/,'-lt.webp'):p;
const BASE='https://david030309-gif.github.io/ne-world/';
let uid=0;
const flag=(r,cls='fl')=>{const i=++uid;if(r==='il')return `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#fff"/><rect y="4" width="32" height="4" fill="#0038b8"/><rect y="24" width="32" height="4" fill="#0038b8"/><path d="M16 10.6l4.7 8.1h-9.4zM16 21.4l-4.7-8.1h9.4z" fill="none" stroke="#0038b8" stroke-width="1.3" stroke-linejoin="round"/></svg>`;if(r==='ae')return `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#fff"/><rect width="32" height="11" fill="#00732f"/><rect y="21" width="32" height="11" fill="#000"/><rect width="9" height="32" fill="#ff0000"/></svg>`;if(r==='mc')return `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="16" fill="#CE1126"/><rect y="16" width="32" height="16" fill="#fff"/></svg>`;if(r==='de'||r==='fr')return '';return r==='ch'
 ?`<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#e4232f"/><path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff"/></svg>`
 :`<svg class="${cls}" viewBox="15 0 30 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="t${i}"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#t${i})" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>`};

const R_={};
// channels that are coming next: clicking one turns the globe to it and opens a short note
const NEXT={de:{id:'de',iso:'276',name:'Ne Kaputt',label:'Германия',coord:[10.4,51.1],logo:'logo-de.webp',zoom:3.2,tag:'Новости Германии на русском',
   hook:'Германия на русском.',desc:'Главные события страны, важные изменения и повседневная жизнь — в одном русскоязычном приложении.'},
 fr:{id:'fr',iso:'250',name:'Ne Provence',label:'Франция',coord:[2.4,46.8],logo:'logo-fr.webp',zoom:2.9,tag:'Новости Франции на русском',
   hook:'Франция на русском.',desc:'Главные события страны, важные изменения и повседневная жизнь — в одном русскоязычном приложении.'}};
const SOON={'276':'Германия','380':'Италия','250':'Франция','724':'Испания','040':'Австрия','528':'Нидерланды','616':'Польша','203':'Чехия','196':'Кипр','840':'США','124':'Канада','792':'Турция','268':'Грузия','688':'Сербия','499':'Черногория','620':'Португалия','428':'Латвия','233':'Эстония','440':'Литва','246':'Финляндия'};
/* live countries. files: where the posts are (loaded only when the country is opened). desc: meta description */
const R={
 ch:{id:'ch',name:'Ne Alpy',label:'Швейцария',iso:'756',coord:[8.23,46.8],tz:'Europe/Zurich',channel:'golosswiss',logo:'logo-ch.webp',
     home:'Швейцария',chips:['Главная','Швейцария','Транспорт','Экономика','Происшествия','Политика','Общество','Здоровье','Спорт','Мир','Афиша'],
     tag:'Новости Швейцарии на русском',in:'Швейцарии',title:'Ne Alpy — новости Швейцарии на русском',files:[['data/ch.json','ch'],['data/eho.json','eho']],
     desc:'Новости Швейцарии на русском: транспорт, экономика, политика и жизнь в стране. Ne Alpy.'},
 uk:{id:'uk',name:'Ne Mayfair',label:'Великобритания',iso:'826',coord:[-2.2,53.6],tz:'Europe/London',channel:'NeMyfair',logo:'logo-uk.webp',
     home:'Великобритания',chips:['Главная','Великобритания','Лондон','Главное за ночь','Транспорт','Экономика','Происшествия','Политика','Общество','Здоровье','Спорт','Мир','Афиша'],
     tag:'Новости Великобритании на русском',in:'Великобритании',title:'Ne Mayfair — новости Великобритании на русском',files:[['data/uk.json','uk']],
     desc:'Новости Великобритании на русском: метро, дороги, экономика и жизнь в стране. Ne Mayfair.'},
 // Ne Lazurka: a site-only region (no Telegram channel). Its posts live in lazurka.json, written in Russian from local sources.
 mc:{id:'mc',name:'Ne Lazurka',label:'Монако и Ницца',iso:null,coord:[7.42,43.74],tz:'Europe/Monaco',channel:null,site:true,logo:'logo-mc-head.webp',
     about:'Монако и Ниццы',home:null,cities:['Монако','Ницца'],chips:['Главная','Монако','Ницца','Тусовки','Нетворкинг','Афиша','Спорт','Экономика','Общество','Транспорт','Происшествия'],
     tag:'Новости Монако и Ниццы на русском',in:'Монако и Ниццы',title:'Ne Lazurka — новости Монако и Ниццы на русском',files:[['lazurka.json','mc',1]],
     desc:'Новости Монако и Ниццы на русском: деньги, недвижимость, события и жизнь на Лазурном берегу.'},
 // Ne Shabbat: site-only like Lazurka. Posts live in shabbat.json, written in Russian from Israeli sources.
 il:{id:'il',name:'Ne Shabbat',label:'Израиль',iso:'376',coord:[35.0,31.6],tz:'Asia/Jerusalem',channel:null,site:true,logo:'logo-il.webp',
     about:'Израиля',home:null,cities:['Тель-Авив','Иерусалим','Хайфа'],chips:['Главная','Тель-Авив','Иерусалим','Хайфа','Афиша','Нетворкинг','Спорт','Политика','Безопасность','Экономика','Общество','Технологии','Транспорт'],
     tag:'Новости Израиля на русском',in:'Израиля',title:'Ne Shabbat — новости Израиля на русском',files:[['shabbat.json','il',1]],
     desc:'Новости Израиля на русском: жизнь в стране, экономика, политика и время шаббата.'},
 // Ne Habibi: site-only like Lazurka and Shabbat (since 03.12.2026). Posts live in habibi.json, written in Russian from UAE sources.
 ae:{id:'ae',name:'Ne Habibi',label:'ОАЭ',iso:'784',coord:[55.3,25.2],tz:'Asia/Dubai',channel:null,site:true,logo:'logo-ae.webp',
     about:'ОАЭ',home:null,cities:['Дубай','Абу-Даби','Шарджа'],chips:['Главная','Дубай','Абу-Даби','Шарджа','Недвижимость','Экономика','Транспорт','Общество','Афиша','Спорт'],
     tag:'Новости ОАЭ на русском',in:'ОАЭ',title:'Ne Habibi — новости ОАЭ на русском',files:[['habibi.json','ae',1]],
     desc:'Новости ОАЭ на русском: недвижимость, цены, транспорт, события и жизнь в Эмиратах. Ne Habibi.'}
};
let DATA={}, region=null, chip='Главная', query='';
/* the drawn feed is kept while an article is open: coming back only shows it again (no redraw, no reloading photos). DV grows when data changes. */
let DV=0,FKEY='';
const store={get(){try{return localStorage.getItem('region')}catch(e){return null}},set(v){try{localStorage.setItem('region',v)}catch(e){}}};

/* ---------- data: one file per country, loaded when the country is opened.
   cache:'no-cache' = the browser asks the server whether the file changed (ETag) and downloads it only if it did ---------- */
const LOADED={},LOADING={};
let HIDDEN=new Set();
/* hooks (David, 21.12.2026, after Blick): a short line above the headline that pulls the reader in, written by the editor in hooks.json {id:"text"}; without one the rubric shows */
let HOOK={};
const byDate=(a,b)=>new Date(b.date)-new Date(a.date);
/* a failed download is an error, not an empty list: the feed then says so and offers «Повторить» */
function fetchJSON(u){const get=()=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);
  return fetch(u,{cache:'no-cache',signal:c.signal}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).finally(()=>clearTimeout(t))};
 const p=window.__pre&&window.__pre[u];if(p){delete window.__pre[u];return p.then(j=>j==null?get():j)}return get()}
const LANG=(window.NWI18N&&NWI18N.lang)||'ru',tr=s=>window.NWI18N?NWI18N.tr(s):s;
/* other languages: the news texts come from i18n/<lang>/<key>.json ({id:{t,p,b,w,pl}}), written by a scheduled task.
   A story without a translation yet stays in Russian and says so in its kicker */
function translate(list,T){if(!T)return list.map(p=>Object.assign({},p,{_ru:1}));return list.map(p=>{const x=T[p.id];if(!x)return Object.assign({},p,{_ru:1});
 return Object.assign({},p,{title:x.t||p.title,paras:x.p||p.paras,bullets:x.b||p.bullets,when:x.w||p.when,place:x.pl||p.place})})}
/* force = a background refresh: the old data stays on screen until the new arrives, and the archive already loaded (ARCH) is kept
   (before 21.12.2026 the refresh every 2 min threw it away: search and rubrics then knew only the newest 60 posts) */
const RAW={};
function loadRegion(k,force){if(LOADED[k]&&!force)return Promise.resolve();if(LOADING[k])return LOADING[k];
 return LOADING[k]=Promise.all(R[k].files.map(([u,key,wrapped])=>Promise.all([fetchJSON(u),LANG==='ru'?null:fetch(`i18n/${LANG}/${key}.json`,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)]).then(([j,T])=>{let list=wrapped?(j&&j[key]):j;if(Array.isArray(list)){list=list.filter(p=>!HIDDEN.has(p.id)&&p.cat!=='Служебное').sort(byDate);const raw=JSON.stringify([list,T]);if(force&&RAW[key]===raw)return;RAW[key]=raw;DV++;
  const now=(LANG==='ru'?list:translate(list,T)).map(tidyPost),end=list.length?+new Date(list[list.length-1].date):0,have=new Set(now.map(p=>p.id));
  DATA[key]=ARCH[key]?now.concat((DATA[key]||[]).filter(p=>!have.has(p.id)&&+new Date(p.date)<=end)):now}})))
  .then(()=>{LOADED[k]=true;DATA=mergeLive(DATA)}).finally(()=>{delete LOADING[k]})}

/* full history (David, 10.12.2026): data/<key>.json holds the newest 60 posts, data/<key>-all.json every post ever published.
   It is fetched only when the reader goes further: «Показать ещё» past the newest, a rubric, a search, or an old link. */
const ARCH={},ARCHK=['ch','uk','eho'];
const archDone=()=>(R[region].files||[]).every(f=>!ARCHK.includes(f[1])||ARCH[f[1]]);
function loadArchive(){const ks=(R[region].files||[]).map(f=>f[1]).filter(k=>ARCHK.includes(k)&&!ARCH[k]);
 if(!ks.length)return Promise.resolve(false);
 return Promise.all(ks.map(k=>ARCH[k]=fetchJSON(`data/${k}-all.json`).then(a=>{if(!Array.isArray(a))return 0;const have=new Set((DATA[k]||[]).map(p=>p.id));
   const add=a.filter(p=>!have.has(p.id)&&!HIDDEN.has(p.id)&&p.cat!=='Служебное').map(p=>tidyPost(LANG==='ru'?p:Object.assign({},p,{_ru:1})));
   if(add.length){DATA[k]=(DATA[k]||[]).concat(add).sort(byDate);DV++}return add.length}).catch(()=>{delete ARCH[k];return 0})))
  .then(n=>n.some(Boolean))}
/* ---------- dates ---------- */
/* David (30.11.2026): no publication times, only the date. A breaking (live) story from today
   says when it was last updated instead. */
const isToday=(iso,tz)=>{const k=x=>DTF('ru-RU',{timeZone:tz}).format(x);return k(new Date(iso))===k(new Date())};
function when(iso,tz,live){
 const d=new Date(iso),now=new Date();
 const day=x=>DTF('ru-RU',{timeZone:tz}).format(x);
 if(day(d)===day(now))return live?'сегодня, обновлено в '+hm(iso,tz):'сегодня';
 if(day(d)===day(new Date(now-864e5)))return 'вчера';
 return DTF('ru-RU',{timeZone:tz,day:'numeric',month:'long'}).format(d);
}
/* date formatters are expensive to build: make each (locale, options) once and reuse it */
const _DTF=new Map();function DTF(loc,o){const k=loc+JSON.stringify(o);let f=_DTF.get(k);if(!f){f=new Intl.DateTimeFormat(loc,o);_DTF.set(k,f)}return f}
const views=n=>n>=1000?(n/1000).toFixed(1).replace('.',',')+' тыс.':String(n);
const hm=(iso,tz)=>DTF('ru-RU',{timeZone:tz,hour:'2-digit',minute:'2-digit'}).format(new Date(iso));
const pl=(n,f)=>f[(n%10===1&&n%100!==11)?0:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?1:2];
/* non-breaking spaces after short words and before units, so «в» or «°» never hang at a line end */
const nb=s=>String(s).replace(/(^|[\s(«])([а-яёА-ЯЁA-Za-z]{1,2}|\d+)\s(?=\S)/g,'$1$2 ').replace(/(\d)\s(?=(°|%|€|₪|£|CHF|км|м|мм|млн|млрд|тыс\.?|шек|руб|фр\.?)(?![а-яё]))/g,'$1 ');
const T=s=>nb(esc(s));
/* stored article text may hold a little HTML (<b>, <br>, links): keep only that, drop every other tag and attribute */
const SAFE_TAG=/^(b|strong|i|em|br|a)$/i;
function safe(h){return String(h).replace(/<\/?([a-z0-9]+)([^>]*)>/gi,(t,n,a)=>{if(!SAFE_TAG.test(n))return '';const close=t[1]==='/';n=n.toLowerCase();
 if(n==='a'){if(close)return '</a>';const u=(a.match(/href\s*=\s*"(https?:\/\/[^"]+)"/i)||a.match(/href\s*=\s*'(https?:\/\/[^']+)'/i)||[])[1];return u?`<a href="${u.replace(/"/g,'%22')}" target="_blank" rel="noopener">`:'<a>'}
 return close?`</${n}>`:n==='br'?'<br>':`<${n}>`})}
/* Telegram leftovers in stored posts (mirrors tidyParas in scripts/tg-core.mjs): reader polls («…?» + «Да / Нет»),
   emoji, link-only paragraphs, «&amp;amp;»; summary bullets that start mid-sentence are left out */
const EMOJI_RE=/[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}\u{20E3}]/gu,POLL_RE=/^(да|нет|не знаю|затрудняюсь ответить|возможно|скорее да|скорее нет)[.!]?$/i;
const lineTxt=l=>l.replace(/<[^>]+>/g,'').replace(EMOJI_RE,'').replace(/\s+/g,' ').trim();
const SIGN_RE=/^(не\s*альпы|ne\s*alpy|ne\s*m[aа]y?fair(\s*\|\s*news)?|echo\s*schweiz|ehoschweiz|echoschweiz)(\s*(&amp;|&|и)\s*(ne\s*alpy|не\s*альпы))?[.!]?$/i;   // channel signature lines (mirrors SIGN in tg-core.mjs)
function tidyParas(ps){const out=[];for(let p of ps||[]){p=String(p).replace(/&amp;(amp;)+/g,'&amp;').replace(EMOJI_RE,'').replace(/<b>\s*<\/b>/g,'');let L=p.split('<br>');
  if(L.length>=2&&POLL_RE.test(lineTxt(L[L.length-1]))){while(L.length&&POLL_RE.test(lineTxt(L[L.length-1])))L.pop();if(L.length&&/\?$/.test(lineTxt(L[L.length-1])))L.pop()}
  L=L.filter(l=>lineTxt(l)&&!/^https?:\/\/\S+$/.test(lineTxt(l))&&!SIGN_RE.test(lineTxt(l)));if(L.length)out.push(L.join('<br>'))}return out}
const unent=s=>String(s).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
function tidyPost(p){if(p.src||p.ad)return p;const q=Object.assign({},p,{paras:tidyParas(p.paras),title:String(p.title||'').replace(EMOJI_RE,'').trim()});
 if(q.bullets)q.bullets=q.bullets.map(b=>unent(String(b).replace(EMOJI_RE,'')).trim()).filter(b=>b.length>=25&&!/^[\d,;:)–—-]|^[а-яё]/.test(b)&&!/\b[A-Z]{1,3}\.$/.test(b)&&!/^https?:/.test(b));return q}


/* ---------- ads: Telegram ad posts never go into the news feed; the newest one (≤ 14 days) is shown once, marked «Реклама».
   Same markers as scripts/tg-core.mjs (AD_RE): the bot flags ads with ad:true, the regex also catches older posts. */
const AD_RE=/на\s+правах\s+рекламы|#?реклама|erid|партн[её]рск(ий|ая) материал|промокод|резервация стол|билеты уже ждут|переходи(те)? и забира|забирай(те)? сво[йи]|купить билеты|билеты по ссылке|karabas\.|ticketmaster\.|eventbrite\./i;
const isAd=p=>!!p&&!p.src&&(p.ad||AD_RE.test(p.title+' '+(p.paras||[]).join(' ')));   // our own site posts (Lazurka, Israel, with src) are never ads
/* ad slot (David, 10.12.2026): until the app launches, the slot shows the newest paid post of this country's channels
   (marked «на правах рекламы» in Telegram, ≤ 30 days old); only without one it says «Здесь могла быть ваша реклама».
   Paid posts never appear as news. AMG_TG = Alpine Media Group's Telegram for buying ads; empty = the button opens ads.html. */
const AMG_TG='';
function curAd(skip){const ks=(R[region]&&R[region].files||[]).map(f=>f[1]);let best=null;
 for(const k of ks)for(const p of DATA[k]||[])if(p!==skip&&isAd(p)&&p.cat!=='Служебное'&&Date.now()-new Date(p.date)<30*864e5&&(!best||new Date(p.date)>new Date(best.date)))best=p;return best}
function adSlot(skip){const ad=curAd(skip);
 if(ad){const lead=firstSentence((ad.paras||[]).map(x=>String(x).replace(/<[^>]+>/g,' ')).join(' '))||'';
  return `<aside class="adslot adpost" aria-label="Реклама"><span class="kick kad">Реклама</span><a class="adlink" href="#${ad.id}">${ad.img?`<img class="adimg" src="${esc(sized(ad.img,'t'))}" data-f="${esc(ad.img)}" onerror="if(this.dataset.f){this.src=this.dataset.f;this.dataset.f=''}" alt="" loading="lazy" decoding="async" width="480" height="320">`:''}<span class="adh">${T(ad.title)}</span>${lead?`<span class="adx">${esc(lead)}</span>`:''}</a><span class="adm">На правах рекламы</span></aside>`}
 const u=AMG_TG?'https://t.me/'+AMG_TG.replace(/^@/,''):'ads.html',ext=AMG_TG?' target="_blank" rel="noopener"':'';
 return `<aside class="adslot" aria-label="Реклама"><span class="kick kad">Реклама</span><p class="adh">Здесь могла быть ваша реклама</p><p class="adx">Русскоязычные читатели в Швейцарии, Великобритании, Монако, Ницце и Израиле. Пост, баннер или спецпроект — в одной стране или во всех.</p><a class="btn" href="${u}"${ext}>Купить рекламу${AMG_TG?' ↗':''}</a><span class="adm">Alpine Media Group${AMG_TG?' · @'+esc(AMG_TG.replace(/^@/,'')):''}</span></aside>`}
const firstSentence=t=>{const m=String(t).match(/^[^.!?…]{10,220}[.!?]/);return m?m[0]:''};
/* search: «е» finds «ё», and Latin/German place names find the Russian ones */
const QAL={zurich:'цюрих',zürich:'цюрих',zuerich:'цюрих',geneva:'женев',genève:'женев',geneve:'женев',genf:'женев',bern:'берн',berne:'берн',basel:'базел',bâle:'базел',lausanne:'лозанн',lugano:'лугано',luzern:'люцерн',lucerne:'люцерн',winterthur:'винтертур',zug:'цуг',london:'лондон',manchester:'манчестер',monaco:'монако',nice:'ницц',nizza:'ницц',israel:'израил',tel:'тель',jerusalem:'иерусалим',haifa:'хайф',switzerland:'швейцар',schweiz:'швейцар',suisse:'швейцар'};
const qn=s=>String(s).toLowerCase().replace(/ё/g,'е');
function qmatch(p,q){const t=qn(p.title+' '+(p.paras||[]).join(' ')+' '+(p.city||'')+' '+(p.place||''));
 return qn(q).split(/\s+/).filter(Boolean).every(w=>t.includes(w)||(QAL[w]&&t.includes(QAL[w])))}
/* the channels sometimes posted the same story twice: one copy only (same title and same opening) */
const dupKey=p=>String(p.title||'').toLowerCase().replace(/[^а-яёa-z0-9]/g,'')+'|'+String((p.paras||[])[0]||'').replace(/<[^>]+>/g,'').toLowerCase().replace(/[^а-яёa-z0-9]/g,'').slice(0,60);
function filtered(){
 const r=R[region];const seen=new Set(),mt=MAPS[region]&&MAPS[region].tg;
 let ps=(DATA[region]||[]).filter(p=>!isAd(p)&&p.tg!==mt&&!seen.has(dupKey(p))&&seen.add(dupKey(p)));
 if(chip===r.home)ps=ps.filter(p=>p.cat!=='Мир');
 else if(chip==='Лондон')ps=ps.filter(p=>p.london);
 else if(r.cities&&r.cities.includes(chip))ps=ps.filter(p=>p.city===chip);
 else if(chip!=='Главная')ps=ps.filter(p=>p.cat===chip);
 if(query)ps=ps.filter(p=>qmatch(p,query));
 return ps;
}
function score(p){const h=(Date.now()-new Date(p.date))/36e5;return (p.img?1:.35)*((p.views||0)+40)/Math.pow(h+6,0.9)}
/* whole sentences only: a bullet the bot had to cut («…») is left out */
const fullBullets=p=>(p.bullets||[]).filter(b=>b&&b.trim().length>=15&&!/…$|\.\.\.$/.test(b.trim()));
const kick=(p,tz)=>{if(isAd(p))return '<span class="kick kad">Реклама</span>';const ru=p._ru?' · на русском':'';return p.urgent&&Date.now()-new Date(p.date)<864e5?`<span class="kick urg">Срочно${isToday(p.date,tz)?' · обновлено в '+hm(p.date,tz):''}${ru}</span>`:(HOOK[p.id]?`<span class="kick hk">${esc(HOOK[p.id])}${ru}</span>`:`<span class="kick">${esc(p.cat||'Движ')}${ru}</span>`)};
/* a list item shows the post's photo; a post without a photo is text only (no placeholder box) */
/* the bots keep two smaller copies of every saved photo (scripts/thumbs.py): img/t (480 px) for thumbnails,
   img/m (1000 px) for the lead and the article. Photos still on Telegram's CDN (live posts) have none: the original is used. */
const SMALL={sth:'t',rth:'t',eth:'t',cth:'m',tfth:'m',lth:'m'};
const sized=(u,k)=>/^img\/[^?]+\.(jpe?g|png|webp)$/i.test(u||'')?'img/'+k+'/'+u.slice(4).replace(/\.\w+$/,'.webp'):u;
const FALLBACK=`onerror="if(this.dataset.f){this.src=this.dataset.f;this.dataset.f=''}else this.parentNode.remove()"`;
/* a small label on the photo, only where it is true (Blick / SRF style): video, an event with a date */
const badge=p=>p.video?'<span class="pbadge pv">Видео</span>':p.start?'<span class="pbadge">Афиша</span>':'';
function pic(p,cls,w,h,eager){
 if(p.img){const s=sized(p.img,SMALL[cls]||'m');return `<span class="${cls}">${/^(lth|tfth|cth|rth)$/.test(cls)?badge(p):''}<img src="${esc(s)}"${s!==p.img?` data-f="${esc(p.img)}"`:''} alt="" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="${w}" height="${h}" ${FALLBACK}></span>`}
 return ''}
const href=p=>'#'+p.id;
function row(p){const tz=R[region].tz,b=fullBullets(p)[0];
 return `<a class="row${p.img?'':' np'}" href="${href(p)}"><span class="rx">${kick(p,tz)}<span class="rt">${T(p.title)}</span>${b?`<span class="rs">${T(b)}</span>`:''}</span>${pic(p,'rth',160,120)}</a>`}
function side(p){const tz=R[region].tz;return `<a class="side${p.img?'':' np'}" href="${href(p)}"><span class="sx">${kick(p,tz)}<span class="st">${T(p.title)}</span></span>${pic(p,'sth',96,72)}</a>`}
/* home blocks: a rubric block (big story + short list), a swipe carousel, the night briefing */
const secHead=c=>`<div class="th"><h2 class="sec">${esc(c)}</h2><a class="tall" href="#${region}" data-chip="${esc(c)}">Все<span aria-hidden="true"> →</span></a></div>`;
function topic(c,items){const tz=R[region].tz,f=items[0],b=fullBullets(f)[0];
 return `<section class="tsec">${secHead(c)}<div class="tgrid"><a class="tfeat${f.img?'':' np'}" href="${href(f)}">${pic(f,'tfth',720,480)}<span class="tft">${T(f.title)}</span>${b?`<span class="rs">${T(b)}</span>`:''}<span class="meta">${when(f.date,tz)}</span></a>
  <div class="tlist">${items.slice(1).map(p=>`<a class="tli" href="${href(p)}"><span class="tlt">${T(p.title)}</span><span class="meta">${when(p.date,tz)}</span></a>`).join('')}</div></div></section>`}
function carousel(c,items){const tz=R[region].tz;
 return `<section class="tsec">${secHead(c)}<div class="crs">${items.map(p=>`<a class="ctile${p.img?'':' np'}" href="${href(p)}">${pic(p,'cth',480,360)}<span class="ctt">${T(p.title)}</span><span class="meta">${when(p.date,tz)}</span></a>`).join('')}</div></section>`}
function brief(p){const tz=R[region].tz,bl=(p.paras||[]).map(x=>plain(x).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&')).map(x=>x.length<=150?x:firstSentence(x)).filter(x=>x&&x.length>=15).slice(0,4);
 return `<a class="brief" href="${href(p)}"><span class="kick">Брифинг · ${when(p.date,tz)}</span><span class="bt">${T(p.title)}</span>${bl.length?`<ol class="bl">${bl.map(x=>`<li>${T(x)}</li>`).join('')}</ol>`:''}<span class="bmore">Читать брифинг<span aria-hidden="true"> →</span></span></a>`}
/* home page rhythm (David, 04.12.2026, after Blick / SRF / BBC): big → small → list → data → big again */
function hero(p,tz){const b=fullBullets(p)[0];
 if(!p.img)return `<a class="lead" href="${href(p)}">${kick(p,tz)}<h2 class="ltt">${T(p.title)}</h2>${b?`<span class="lsum">${T(b)}</span>`:''}<span class="meta">${when(p.date,tz)}${p.src?' · '+esc(p.src.name):''}</span></a>`;
 const s=sized(p.img,'m');
 return `<a class="lead hero" href="${href(p)}"><span class="lth hero">${badge(p)}<img src="${esc(s)}"${s!==p.img?` data-f="${esc(p.img)}"`:''} alt="" fetchpriority="high" decoding="async" width="1200" height="800" ${FALLBACK}><span class="hcap">${kick(p,tz)}<h2 class="ltt">${T(p.title)}</h2></span></span>${b?`<span class="lsum">${T(b)}</span>`:''}<span class="meta">${when(p.date,tz)}${p.src?' · '+esc(p.src.name):''}</span></a>`}
function shortList(c,items){const tz=R[region].tz;
 return `<section class="tsec short">${secHead(c)}<ul class="sl">${items.map(p=>`<li><a href="${href(p)}"><span class="tlt">${T(p.title)}</span><span class="meta">${when(p.date,tz)}</span></a></li>`).join('')}</ul></section>`}
/* «Самое читаемое»: real Telegram views, the last 7 days (only channels that have views: Ne Alpy, Ne Mayfair) */
function popular(main,lead){const tz=R[region].tz,wk=main.filter(p=>p!==lead&&p.views>0&&Date.now()-new Date(p.date)<7*864e5).sort((a,b)=>b.views-a.views).slice(0,5);
 if(wk.length<3)return '';
 return `<section class="pop"><h2 class="sec">Самое читаемое за неделю</h2><ol>${wk.map((p,i)=>`<li><a href="${href(p)}"><span class="pn">${i+1}</span><span><span class="tlt">${T(p.title)}</span><span class="meta">${when(p.date,tz)} · ${views(p.views)} ${pl(p.views,['просмотр','просмотра','просмотров'])}</span></span></a></li>`).join('')}</ol></section>`}
/* exchange rates of the local currency (ECB reference rates via Frankfurter, no key); the dirham is pegged to the dollar */
const FXB={ch:['CHF','франк'],uk:['GBP','фунт'],mc:['EUR','евро'],il:['ILS','шекель'],ae:['AED','дирхам']},FXS={EUR:'€',USD:'$',GBP:'£',CHF:'CHF'};let FXC={};
function fxBlock(){const b=FXB[region];if(!b)return '';return `<section class="fx" data-fx="${region}" hidden></section>`}
async function fxFill(){const el=$('#feed [data-fx]');if(!el)return;const k=el.dataset.fx,[cur,nm]=FXB[k];
 try{const base=cur==='AED'?'USD':cur,to=['EUR','USD','GBP','CHF'].filter(x=>x!==cur&&x!==base).concat(cur==='AED'?['USD']:[]);
  const key=base+to;let d=FXC[key];
  if(!d){d=await (await fetch(`https://api.frankfurter.dev/v1/latest?base=${base}&symbols=${[...new Set(to.filter(x=>x!==base))].join(',')}`)).json();FXC[key]=d}
  const rate=x=>cur==='AED'?(x==='USD'?1/3.6725:d.rates[x]/3.6725):d.rates[x];
  const list=['EUR','USD','GBP','CHF'].filter(x=>x!==cur).slice(0,3).map(x=>[x,rate(x)]).filter(([,v])=>v);
  if(!list.length||!el.isConnected)return;
  const f=v=>v.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:v<.1?4:2});
  const dd=DTF('ru-RU',{day:'numeric',month:'long'}).format(new Date(d.date));
  el.innerHTML=`<h2 class="sec">Курс · 1 ${nm}</h2><div class="fxr">${list.map(([x,v])=>`<span><b>${f(v)}</b> ${FXS[x]}</span>`).join('')}</div><span class="meta">По данным ЕЦБ на ${dd}${cur==='AED'?' · дирхам привязан к доллару':''}</span>`;el.hidden=false}catch(e){}}
function bigCard(p){const tz=R[region].tz,b=fullBullets(p)[0];
 return `<a class="bigc" href="${href(p)}">${pic(p,'tfth',720,480)}${kick(p,tz)}<span class="tft">${T(p.title)}</span>${b?`<span class="rs">${T(b)}</span>`:''}<span class="meta">${when(p.date,tz)}</span></a>`}
const PAGE=24;let shown=PAGE;
function dayLabel(iso,tz){const d=new Date(iso),k=x=>DTF('ru-RU',{timeZone:tz}).format(x);
 const dm=DTF('ru-RU',{timeZone:tz,day:'numeric',month:'long'}).format(d);
 if(k(d)===k(new Date()))return 'Сегодня, '+dm;if(k(d)===k(new Date(Date.now()-864e5)))return 'Вчера, '+dm;
 return DTF('ru-RU',{timeZone:tz,weekday:'long'}).format(d).replace(/^./,c=>c.toUpperCase())+', '+dm}
/* country lists are alphabetical by the name shown in the reader's language (David, 01.12.2026) */
const shownName=x=>{const L=window.NWI18N;return L&&L.lang!=='ru'?L.tr(x.label):x.label};
const abc=list=>list.slice().sort((a,b)=>shownName(a).localeCompare(shownName(b),(window.NWI18N&&window.NWI18N.lang)||'ru'));
function others(){return `<section class="others"><h2 class="sec">Другие страны</h2><ul>${abc(Object.values(R)).filter(r=>r.id!==region).map(r=>`<li><a href="#${r.id}"><span class="oname">${esc(r.label)}</span><span class="otag">${esc(r.tag)}</span></a></li>`).join('')}<li><a href="#globe"><span class="oname">Все страны на глобусе</span><span class="otag">Германия и Франция скоро</span></a></li></ul></section>`}
/* loading: our globe turning (meridians sweep), instead of a bare «Загружаем…» (David, 09.12.2026) */
const LDHTML=`<div class="loading" role="status"><svg class="ldg" viewBox="0 0 64 64" aria-hidden="true"><circle class="o" cx="32" cy="32" r="27"/><path class="l" d="M5 32h54M8.6 19h46.8M8.6 45h46.8"/>${[0,1,2,3].map(i=>`<ellipse class="m" cx="32" cy="32" rx="27" ry="27"><animate attributeName="rx" values="27;0;27" keyTimes="0;.5;1" dur="2.4s" begin="${-i*.6}s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></ellipse>`).join('')}<circle class="dot" cx="32" cy="32" r="3"/></svg><span>Загружаем…</span></div>`;
function renderFeed(){
 const r=R[region],tz=r.tz;
 renderChips();
 const feed=$('#feed');
 if(!LOADED[region]){feed.innerHTML=LDHTML;return}
 if((chip!=='Главная'||query||shown>PAGE)&&!archDone()){const reg=region;loadArchive().then(ch=>{if(ch&&reg===region&&!$('#feed').hidden){const y=scrollY;renderFeed();scrollTo(0,y)}})}
 let ps=filtered();
 const h1=`<h1 class="vh" tabindex="-1">${esc(r.title)}</h1>`;
 if(!ps.length){feed.innerHTML=h1+mapStrip()+`<p class="empty">${query?'По запросу «'+esc(query)+'» ничего не нашли.':'В этой рубрике пока нет новостей.'} <a href="#${region}" data-chip="Главная" data-clear>Все новости ${esc(r.in)}</a></p>`;return}
 let html=h1+mapStrip(),rest=ps;
 if(chip==='Главная'&&!query){
  /* home (David, 02.12.2026, after Blick / 20 Minuten / BBC): lead + «Также важно», the night briefing as its own block
     (older briefings only under their chip), then one block per rubric (newest rubric first, every second one a swipe
     carousel), then the rest by day. */
  const main=ps.filter(p=>!p.digest),dig=ps.find(p=>p.digest);
  const pool=main.filter(p=>Date.now()-new Date(p.date)<3*864e5);
  /* fresh stories (12 h) always reach the top even without a photo (David, 09.12.2026: UK posts without photos sank below
     a day-old photo story): a photo lead older than a day gives way to the newest story, and «Также важно» starts with them */
  const age=p=>Date.now()-new Date(p.date),fresh=main.filter(p=>age(p)<12*36e5).sort((a,b)=>age(a)-age(b));
  let lead=[...(pool.length?pool:main)].filter(p=>p.img).sort((a,b)=>score(b)-score(a))[0]||main[0]||ps[0];
  if(fresh.length&&!fresh.includes(lead)&&age(lead)>24*36e5)lead=fresh.find(p=>p.img)||fresh[0];
  const also=[...fresh.filter(p=>p!==lead),...[...(pool.length>4?pool:main)].filter(p=>p!==lead).sort((a,b)=>score(b)-score(a))]
    .filter((p,i,a)=>a.indexOf(p)===i).slice(0,4);
  // the lead's own package: 1–2 more stories from its rubric right under it
  const pkg=main.filter(p=>p!==lead&&!also.includes(p)&&p.cat&&p.cat===lead.cat&&Date.now()-new Date(p.date)<7*864e5).slice(0,2);
  html+=`<section class="top"><div class="leadc">${hero(lead,tz)}${pkg.length?`<div class="pkg">${pkg.map(side).join('')}</div>`:''}</div>
    <aside class="also" aria-labelledby="alsoh"><h2 class="sec" id="alsoh">Также важно</h2>${also.map(side).join('')}</aside></section>`;
  const sh=new Set([lead,...also,...pkg]);
  if(dig&&Date.now()-new Date(dig.date)<2*864e5)html+=brief(dig);
  if(region==='mc'||region==='il')html+=mcEventsStrip(region);
  const skip=new Set(['Главная',r.home,'Лондон','Главное за ночь',...(r.cities||[])]);
  const secs=[];
  for(const c of r.chips){if(skip.has(c))continue;
   const items=main.filter(p=>p.cat===c&&!sh.has(p)&&Date.now()-new Date(p.date)<10*864e5).slice(0,4);
   if(items.length>=2){secs.push([c,items]);items.forEach(p=>sh.add(p))}}
  secs.sort((a,b)=>new Date(b[1][0].date)-new Date(a[1][0].date));
  const pop=popular(main,lead),fx=fxBlock();
  if(!secs.length)html+=pop+fx;
  if(secs.length<2)html+=`<section class="grp">${adSlot()}</section>`;
  secs.forEach(([c,items],i)=>{html+=i%3===0?topic(c,items):i%3===1?carousel(c,items):shortList(c,items);
   if(i===0)html+=pop;if(i===1)html+=`<section class="grp">${adSlot()}</section>`;if(i===2||(i===secs.length-1&&i<2))html+=fx});
  rest=main.filter(p=>!sh.has(p));
  if(rest.length)html+=`<h2 class="feedh">Все новости</h2>`;
 }
 const vis=rest.slice(0,shown);
 const groups=[];for(const p of vis){const d=dayLabel(p.date,tz);let g=groups[groups.length-1];if(!g||g.d!==d){g={d,ps:[]};groups.push(g)}g.ps.push(p)}
 if(groups.length)html+=`<section class="grp alln">${groups.map(g=>{const big=g.ps.length>2&&g.ps.find(p=>p.img);return `<h2 class="day">${g.d}</h2>${big?bigCard(big):''}${g.ps.filter(p=>p!==big).map(row).join('')}`}).join('')}</section>`;
 html+=rest.length>shown?`<div class="more"><button type="button" class="btn" data-more>Показать ещё ${Math.min(PAGE,rest.length-shown)} ${pl(Math.min(PAGE,rest.length-shown),['новость','новости','новостей'])}</button></div>`:!archDone()?`<div class="more"><button type="button" class="btn" data-more>Показать более ранние новости</button></div>`:others();
 feed.innerHTML=html;nowFilm();fxFill();
}
function renderChips(){const r=R[region],dz=/-dvizh$|^eho-/.test(location.hash.slice(1));
 let list=dz?DZF:r.chips;const on=dz?dzf:chip;
 // rubrics with no stories are not shown (the one that is open stays)
 if(dz?DATA.eho:LOADED[region]){const save=[chip,query,dzf];query='';
  list=list.filter((c,i)=>{if(!i||c===on)return true;if(dz){dzf=c;return dzList().length>0}chip=c;return filtered().length>0});[chip,query,dzf]=save}
 $('#chips').innerHTML=list.map(c=>`<a href="#${dz?'ch-dvizh':region}" data-${dz?'dzf':'chip'}="${esc(c)}" ${c===on?'aria-current="true" class="on"':''}>${esc(c)}</a>`).join('');
 requestAnimationFrame(catMore)}
function catMore(){const n=$('#chips'),b=$('#cmore');if(!n||!b)return;const over=n.scrollWidth>n.clientWidth+4;$('#catw').classList.toggle('over',over);$('#catw').classList.toggle('end',n.scrollLeft+n.clientWidth>=n.scrollWidth-4)}
function applyRegion(){
 const r=R[region];
 document.documentElement.dataset.r=region;
 $('#regionBtn').innerHTML=`${flag(region)}<span class="nm">${esc(r.label)}</span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>`;
 $('#logo').innerHTML=`<img src="${LG(r.logo)}" data-lg="${r.logo}" alt="" width="40" height="30"><span>${esc(r.name)}</span>`;
 $('#logo').href='#'+region;$('#logo').setAttribute('aria-label',r.name+' — главная');
 {let ic=document.querySelector('link[rel=icon]');if(ic)ic.href=r.logo}
 $('#foot').innerHTML=r.channel?`${esc(r.name)} · Alpine Media Group`:`${esc(r.name)}: пишем своими словами, со ссылкой на источник`;
}
/* tab title, description, canonical and share preview for the current view */
function setMeta(title,desc,url,img){title=tr(title);desc=tr(desc);document.title=title;const m=(sel,attr,v)=>{const e=document.querySelector(sel);if(e&&v)e.setAttribute(attr,v)};
 m('meta[name=description]','content',desc);m('meta[property="og:title"]','content',title);m('meta[property="og:description"]','content',desc);
 m('meta[property="og:url"]','content',url);m('link[rel=canonical]','href',url);m('meta[property="og:image"]','content',img||BASE+'og.jpg')}
const pageURL=p=>{const [k,n]=p.id.split('-');return `${BASE}${k}/${n}/`};
const plain=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();

/* Telegram videos play inside the app: the worker (?v=channel/num) finds the video file link on Telegram's public
   post page, the app plays it in its own <video>. Too big for the web page, or anything fails: the post opens in Telegram. */
function playTg(btn){
 const fig=btn.closest('figure'),tg=btn.dataset.tgv,m=/t\.me\/([A-Za-z0-9_]+)\/(\d+)/.exec(tg);
 const out=()=>{fig.classList.remove('load');window.open(tg,'_blank','noopener')};
 if(!m||!LIVE_RELAY)return out();
 fig.classList.add('load');btn.disabled=true;
 fetch(`${LIVE_RELAY}?v=${m[1]}/${m[2]}`).then(r=>r.json()).then(j=>{
  if(!j.src){btn.disabled=false;return out()}
  const im=fig.querySelector('img'),v=document.createElement('video');
  v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
  v.poster=(im&&im.currentSrc)||j.poster||'';v.src=j.src;
  v.onerror=()=>{v.remove();if(im)im.hidden=false;btn.hidden=false;btn.disabled=false;out()};
  if(im)im.hidden=true;fig.querySelector('.vblank')?.remove();btn.hidden=true;fig.classList.remove('load');fig.prepend(v);
  v.play().catch(()=>{});
 }).catch(()=>{btn.disabled=false;out()});
}

/* ---------- article ---------- */
function renderPost(p,k){
 const r=R[region],tz=r.tz,list=(DATA[k]||[]).filter(x=>!isAd(x)),i=list.indexOf(p);
 const backTo=k==='eho'?['#ch-dvizh','Весь «Движ»']:['#'+region,'Все новости '+r.in];
 const rel=list.filter(x=>x!==p&&x.cat&&x.cat===p.cat).slice(0,3);
 const next=list[i+1]||list[0]!==p&&list[0];
 const url=pageURL(p),txt=p.title;
 const src=p.src?`<a class="src" href="${esc(p.src.url)}" target="_blank" rel="noopener">Источник: ${esc(p.src.name)} ↗</a>`:(p.tg&&(k==='eho'||p.video||!(p.paras||[]).length)?`<a class="src" href="${esc(p.tg)}" target="_blank" rel="noopener">${p.video?'Смотреть видео в Telegram ↗':'Читать в Telegram ↗'}</a>`:'');
 $('#post').innerHTML=`<a class="backl" href="${backTo[0]}">← ${backTo[1]}</a>
  ${kick(p,tz)}<h1 class="ah" tabindex="-1">${T(p.title)}</h1>
  <p class="ameta">${when(p.date,tz,p.urgent)} · ${p.src?esc(p.src.name):(k==='eho'?'ehoschweiz':esc(r.name))}${!p.src&&k==='eho'&&p.views?' · '+views(p.views)+' '+pl(p.views,['просмотр','просмотра','просмотров']):''}</p>
  ${p.video&&p.tg?`<figure class="afig vfig">${p.img?`<img src="${esc(sized(p.img,'m'))}" data-f="${esc(p.img)}" onerror="if(this.dataset.f){this.src=this.dataset.f;this.dataset.f=''}" alt="" fetchpriority="high" decoding="async" width="1200" height="800">`:'<div class="vblank"></div>'}<button type="button" class="vplay" data-tgv="${esc(p.tg)}" aria-label="Смотреть видео"><span aria-hidden="true"></span></button></figure>`:p.img?`<figure class="afig"><img src="${esc(sized(p.img,'m'))}" data-f="${esc(p.img)}" onerror="if(this.dataset.f){this.src=this.dataset.f;this.dataset.f=''}" alt="" fetchpriority="high" decoding="async" width="1200" height="800">${p.credit?`<figcaption class="cred">Фото: <a href="${esc(p.credit.url)}" target="_blank" rel="noopener">${esc(LANG==='ru'?p.credit.by:p.credit.by.replace(', автор ',', by '))}</a>, ${esc(p.credit.lic)} · Wikimedia Commons</figcaption>`:''}</figure>`:''}
  <div class="body">${p.paras.map(x=>`<p>${nb(safe(x))}</p>`).join('')}</div>
  <p class="asrc">${src}</p>
  <div class="share" aria-label="Поделиться"><span class="shl">Поделиться</span>
   ${navigator.share?`<button type="button" class="lnk" data-share>Отправить…</button>`:''}
   <a class="lnk" href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Telegram</a>
   <a class="lnk" href="https://wa.me/?text=${encodeURIComponent(txt+' '+url)}" target="_blank" rel="noopener">WhatsApp</a>
   <button type="button" class="lnk" data-copy="${esc(url)}">Скопировать ссылку</button></div>
  ${k==='eho'||isAd(p)?'':adSlot(p)}
  ${rel.length?`<section class="grp"><h2 class="sec">Ещё по теме</h2>${rel.map(row).join('')}</section>`:''}
  ${next?`<section class="grp"><h2 class="sec">Следующая новость</h2>${row(next)}</section>`:''}`;
 setMeta(`${plain(p.title)} — ${k==='eho'?'ehoschweiz':r.name}`,plain(fullBullets(p)[0]||p.paras[0]||'').slice(0,180),url,p.img?BASE+p.img:null);
}

/* ---------- Движ (ehoschweiz): same list as the news, plus the giveaway as one featured block ---------- */
const GIVE={title:'Scally Milano — Цюрих',prize:'2 билета на концерт',date:'2026-12-14T19:30:00+01:00',place:'Maison25, Talstrasse 25, Zürich',doors:'двери в 19:30',tg:'https://t.me/ehochweiz/449',
 steps:[['ehoschweiz','https://t.me/ehochweiz'],['Ne Alpy','https://t.me/golosswiss'],['Ne Mayfair','https://t.me/NeMyfair']]};
let dzf='Всё';
const DZF=['Всё','Видео','Фото','От подписчиков','Срочно'];
function dzList(){const seen=new Set();let ps=(DATA.eho||[]).filter(p=>!seen.has(dupKey(p))&&seen.add(dupKey(p)));
 if(dzf==='Видео')ps=ps.filter(p=>p.video);else if(dzf==='Фото')ps=ps.filter(p=>p.img&&!p.video);else if(dzf==='От подписчиков')ps=ps.filter(p=>p.sub);else if(dzf==='Срочно')ps=ps.filter(p=>p.urgent);
 if(query)ps=ps.filter(p=>qmatch(p,query));return ps}
function giveaway(){const days=Math.ceil((new Date(GIVE.date)-Date.now())/864e5);if(days<0)return '';
 return `<section class="ticket" aria-labelledby="gvh"><a class="tpost" href="${GIVE.tg}" target="_blank" rel="noopener" aria-label="Пост о розыгрыше в Telegram"><img src="eho/giveaway.jpg" alt="Постер: Scally Milano, Цюрих, 14 декабря, Maison25" loading="lazy" decoding="async" width="1015" height="1280"></a>
  <div class="tmain"><span class="tkick">Розыгрыш · ${esc(GIVE.prize)}</span>
   <h2 id="gvh">${T(GIVE.title)}</h2>
   <p class="tinfo"><b>14 декабря</b>, ${GIVE.doors} · ${esc(GIVE.place)}</p>
   <ol class="tsteps">${GIVE.steps.map(([n,u])=>`<li>Подпишись на <a href="${u}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ol>
   <a class="tjoin" href="${GIVE.tg}" target="_blank" rel="noopener">Участвовать в Telegram ↗</a></div>
  <div class="tstub"><small>до концерта</small><b>${days}</b><small>${pl(days,['день','дня','дней'])}</small><span>Итоги — в канале</span></div></section>`}
/* Движ: photo-first board for the young audience (same fonts and rules as the rest, its own violet) */
function tile(p){const tz=R.ch.tz,m=`<span class="tm">${when(p.date,tz)}${p.views?' · '+views(p.views):''}</span>`;
 if(!p.img)return `<a class="tile tnote" href="#${p.id}"><span class="tq" aria-hidden="true">«</span>${p.sub?'<span class="tkick">От подписчика</span>':''}<span class="tt">${T(p.sub?p.title.replace(/^От подписчика:\s*/,''):p.title)}</span>${m}</a>`;
 const badge=p.urgent?'<span class="tb red">Срочно</span>':p.video?`<span class="tb">▶ ${esc(p.dur||'видео')}</span>`:'';
 return `<a class="tile" href="#${p.id}"><span class="tim"><img src="${esc(sized(p.img,'t'))}" data-f="${esc(p.img)}" onerror="if(this.dataset.f){this.src=this.dataset.f;this.dataset.f=''}" alt="" loading="lazy" decoding="async" style="aspect-ratio:${p.ar||1.25}">${badge}</span><span class="tt">${T(p.title)}</span>${m}</a>`}
/* ---------- search page (David, 21.12.2026, after Blick): its own page #<country>-search ----------
   The field stays on top while results scroll. Before typing: recent searches and the rubrics (big rows, like Blick).
   Results are drawn into their own box as you type, so the feed is never redrawn and nothing jumps.
   iOS opens the keyboard only inside the tap itself, so the tap focuses a hidden field (#kbp) and the real one takes over. */
let sq='',sFocus=false,sMore=30,sT=0;
const recent=()=>{try{return JSON.parse(localStorage.getItem('nwRecent')||'[]')}catch(e){return []}};
function addRecent(q){q=String(q||'').trim();if(q.length<2)return;try{localStorage.setItem('nwRecent',JSON.stringify([q,...recent().filter(x=>qn(x)!==qn(q))].slice(0,6)))}catch(e){}}
const SVGS={glass:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>',
 clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 chev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'};
function openSearch(){
 let k=$('#kbp');if(!k){k=document.createElement('input');k.id='kbp';k.type='text';k.tabIndex=-1;k.setAttribute('aria-hidden','true');k.setAttribute('autocomplete','off');document.body.appendChild(k)}
 if(matchMedia('(pointer:coarse)').matches)try{k.focus({preventScroll:true})}catch(e){}
 const h=region+'-search';
 if(location.hash.slice(1)===h){const i=$('#sq');if(i)i.focus({preventScroll:true});scrollTo({top:0,behavior:'smooth'});return}
 sFocus=true;location.hash=h}
function renderSearch(){const r=R[region],f=$('#feed');setMeta(tr('Поиск')+' — '+r.name,r.desc,BASE);
 if(!f.querySelector('#sq'))f.innerHTML=`<h1 class="vh" tabindex="-1">Поиск по новостям</h1><div class="sbox"><label class="sfield">${SVGS.glass}<input id="sq" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Поиск по новостям" aria-label="Поиск по новостям"><button type="button" class="sclr" aria-label="Очистить" hidden>${SVGS.x}</button></label></div><div id="sres" aria-live="polite"></div>`;
 const i=$('#sq');if(i.value!==sq)i.value=sq;sres();
 if(!archDone()){const reg=region;loadArchive().then(()=>{if(reg===region&&$('#sres'))sres()})}
}
/* iOS scrolls the page to «show» a focused field (the page opened 100 px down, the first rubrics were hidden): an invisible field is not scrolled to,
   and for the first second any scroll that is not the reader's finger is undone */
function focusSearch(){const i=$('#sq');sFocus=false;if(!i)return;i.style.opacity='0';i.focus({preventScroll:true});scrollTo(0,0);setTimeout(()=>{i.style.opacity=''},60);
 let on=true;const back=()=>{if(on&&scrollY>0)scrollTo(0,0)},off=()=>{on=false;removeEventListener('scroll',back);window.visualViewport&&visualViewport.removeEventListener('resize',back)};
 addEventListener('scroll',back,{passive:true});window.visualViewport&&visualViewport.addEventListener('resize',back);addEventListener('touchmove',off,{passive:true,once:true});setTimeout(off,1100)}
function sres(){const box=$('#sres');if(!box)return;const r=R[region],q=sq.trim(),c=$('.sclr');if(c)c.hidden=!q;
 const save=[chip,query];
 if(!q){query='';const list=(r.chips||[]).filter((x,i)=>i&&(chip=x,filtered().length>0));[chip,query]=save;const rc=recent();
  box.innerHTML=(rc.length?`<section class="sgrp"><div class="shd"><h2 class="sec">Недавние запросы</h2><button type="button" class="slink" data-srclear>Очистить</button></div>${rc.map(x=>`<button type="button" class="srq" data-sq="${esc(x)}">${SVGS.clock}<span>${esc(x)}</span></button>`).join('')}</section>`:'')
   +(list.length?`<section class="sgrp"><h2 class="sec">Рубрики</h2><nav class="srub" aria-label="Рубрики">${list.map(x=>`<a href="#${region}" data-chip="${esc(x)}"><span>${esc(x)}</span>${SVGS.chev}</a>`).join('')}</nav></section>`:'');
  return}
 chip='Главная';query=q;const ps=filtered();[chip,query]=save;const n=ps.length;
 box.innerHTML=n?`<section class="sgrp"><p class="scount">${n} ${pl(n,['новость','новости','новостей'])}</p><div class="sl">${ps.slice(0,sMore).map(row).join('')}</div>${n>sMore?`<div class="more"><button type="button" class="btn" data-smore>Показать ещё</button></div>`:''}</section>`
  :`<section class="sgrp"><p class="empty">${archDone()?'По запросу «'+esc(q)+'» ничего не нашли.':'Ищем в архиве…'}</p></section>`}
document.addEventListener('input',e=>{if(e.target.id!=='sq')return;sq=e.target.value;sMore=30;const c=$('.sclr');if(c)c.hidden=!sq.trim();clearTimeout(sT);sT=setTimeout(()=>{sres();if(scrollY>0)scrollTo(0,0)},110)});
document.addEventListener('keydown',e=>{if(e.target.id==='sq'&&e.key==='Enter'){e.preventDefault();addRecent(sq);e.target.blur()}});
document.addEventListener('click',e=>{
 if(e.target.closest('.sclr')){e.preventDefault();sq='';const i=$('#sq');i.value='';sres();i.focus({preventScroll:true});return}
 const rq=e.target.closest('[data-sq]');if(rq){sq=rq.dataset.sq;$('#sq').value=sq;addRecent(sq);sres();return}
 if(e.target.closest('[data-srclear]')){try{localStorage.removeItem('nwRecent')}catch(x){}sres();return}
 if(e.target.closest('[data-smore]')){sMore+=30;sres();return}
 if(e.target.closest('#sres a.row'))addRecent(sq)});
// scrolling the results puts the keyboard away, like in native apps
addEventListener('touchmove',e=>{const a=document.activeElement;if(a&&a.id==='sq'&&!e.target.closest('.sbox'))a.blur()},{passive:true});
function renderDvizh(){
 renderChips();
 const feed=$('#feed');if(!LOADED.ch){feed.innerHTML=LDHTML;return}
 const ps=dzList();
 feed.innerHTML=`<h1 class="vh" tabindex="-1">Движ — ehoschweiz</h1>
  <div class="dztop"><p><b>ehoschweiz</b> — видео, фото и истории молодёжной Швейцарии. Есть своё видео?</p><a class="btn" href="https://t.me/ehochweiz?direct" target="_blank" rel="noopener">Прислать видео в Telegram ↗</a></div>
  ${dzf==='Всё'&&!query?giveaway():''}
  ${ps.length?`<div class="board">${ps.map(tile).join('')}</div>`:'<p class="empty">Здесь пока пусто.</p>'}`;
}

/* ---------- live maps ---------- */
const MAPS={uk:{title:'Ne Mayfair Live',tg:'https://t.me/NeMyfair'},ch:{title:'Швейцария сейчас',updated:'08:10',tg:'https://t.me/golosswiss/1094',
 geo:'map/ch-cantons.json',
 groups:[
  ['train','Поезда',[{b:'SBB',t:'IR26 · Giubiasco',x:'Техническая неисправность. Поезда опаздывают, часть поездов отменят',u:'до 15:00',ll:[9.006,46.172]},
                     {b:'RBS',t:'S9 · Bern Felsenau',x:'Техническая неисправность. Поездов меньше обычного',u:'до 12:30',ll:[7.444,46.967]}],'Ещё 1 нарушение на местных и горных линиях'],
  ['road','Дороги',[{b:'A1',t:'Effretikon – км 316.5, на St. Gallen',x:'Участок закрыт после аварии',ll:[8.69,47.43]},
                    {b:'A14',t:'Zug – Baar, на Walterswil',x:'Пробка, много машин',ll:[8.52,47.19]}],'Ещё 1 затруднение на дорогах'],
  ['warn','Предупреждения властей',[{b:'!',t:'Bristenstrasse',x:'Движение по дороге ограничено, возможны задержки',ll:[8.69,46.77]}],'Ещё 2 предупреждения'],
  ['aval','Горы',[{b:'3/5',t:'Лавинная опасность 3 из 5',x:'Graubünden, Wallis, Bern и ещё 6 кантонов. Вне лыжных трасс опасно'}],'']],
 aval:[23,18,2,4,8,21,5,6,7],
 stats:[['2','нарушения в работе транспорта'],['3','затруднения на дорогах'],['3','предупреждения властей'],['3/5','лавинная опасность']],
 what:'Нарушения в движении поездов SBB, BLS и других перевозчиков, аварии и пробки на автобанах, лавинная опасность в горах и предупреждения властей.',
 src:'SBB · ASTRA · SLF · Alertswiss · opentransportdata',
 note:'Данные приходят из официальных источников с небольшой задержкой. Перед поездкой сверяйтесь с приложением SBB, а при тревоге следуйте указаниям властей.'}};
const KT={1:'ZH',2:'BE',3:'LU',4:'UR',5:'SZ',6:'OW',7:'NW',8:'GL',9:'ZG',10:'FR',11:'SO',12:'BS',13:'BL',14:'SH',15:'AR',16:'AI',17:'SG',18:'GR',19:'AG',20:'TG',21:'TI',22:'VD',23:'VS',24:'NE',25:'GE',26:'JU'};
/* ---------- Live Swiss map: the same live.json the server uses for t.me/golosswiss/1094, published to a gist every 5 min ---------- */
const CHLIVE='https://gist.githubusercontent.com/rezniklev341-create/b6997af7d51f5a673ce7978503adf4c1/raw/live.json';
const CHG=[['trains','train','Поезда и транспорт'],['roads','road','Дороги'],['alerts','warn','Предупреждения властей'],['weather','aval','Горы']];
/* map badges stay short: a long operator name becomes its usual abbreviation (the full name stays in the card) */
const OPS={'postauto':'Bus','appenzeller bahnen':'AB','zentralbahn':'ZB','rhätische bahn':'RhB','rhaetische bahn':'RhB','matterhorn gotthard bahn':'MGB','südostbahn':'SOB','schweizerische südostbahn':'SOB','montreux oberland bernois':'MOB','transports publics fribourgeois':'TPF','regionalverkehr bern-solothurn':'RBS','frauenfeld-wil-bahn':'FW','aare seeland mobil':'ASm','sihltal zürich uetliberg bahn':'SZU','forchbahn':'FB','jungfraubahn':'JB','berner oberland-bahnen':'BOB','thurbo':'THURBO','travys':'TRAVYS'};
function shortOp(o){o=String(o).trim();const k=o.toLowerCase();if(OPS[k])return OPS[k];if(o.length<=5)return o;
 const w=o.split(/[\s\-–]+/).filter(x=>/^[A-ZÄÖÜА-Я]/.test(x));return w.length>1?w.map(x=>x[0]).join('').slice(0,4):o.slice(0,4)+'.'}
/* the AMG server sometimes writes the SBB 'Ersatzbusse' notice as «Вместо автобусов автобусы, автобусы не ходят…» */
function chFixWhat(x){return x.replace(/Вместо автобусов автобусы[,.]?\s*автобусы не ходят/i,'Вместо поездов ходят автобусы').replace(/Вместо автобусов автобусы/i,'Вместо поездов ходят автобусы')}
function chFromLive(J){const groups=[],cnt={};
 for(const [sec,k,name] of CHG){
  const its=(J.items||[]).filter(i=>i.sec===sec).sort((a,b)=>(a.minor?1:0)-(b.minor?1:0));cnt[k]=its.length;
  const rows=its.map(it=>{const [h,...rest]=(it.kicker||'').split(' · ');let x=chFixWhat(it.what||''),u='',line=it.line;
   if(/^автобус$/i.test(line||'')&&/на путях|поезд|вместо поездов/i.test(x))line='Поезда';   // trains replaced by buses, not a bus line
   const m=x.match(/[.,]?\s*[Пп]римерно (до \d{1,2}:\d\d)\.?$/);if(m){u=m[1];x=x.slice(0,m.index)}
   const at=Array.isArray(it.at)?it.at:[];
   if(k==='aval')return {b:((it.kicker||'').match(/(\d) из 5/)||[,'!'])[1]+(/из 5/.test(it.kicker||'')?'/5':''),t:it.kicker||'Лавины',x:[it.place,x].filter(Boolean).join('. ')};
   const op=it.op||h||'•',b=k==='warn'?'!':shortOp(op),full=k!=='warn'&&b!==op?op:'';
   return {b,t:[full,k==='warn'?'':(line||rest.join(' · ')),it.place].filter(Boolean).join(' · ')||h,x,u,ll:at[0]||null}});
  if(rows.length)groups.push([k,name,rows.slice(0,8),rows.length>8?`Ещё ${rows.length-8}`:''])}
 const av=(J.items||[]).find(i=>i.sec==='weather'),lvl=av&&((av.kicker||'').match(/(\d) из 5/)||[])[1];
 const stats=[[cnt.train,pl(cnt.train,['нарушение','нарушения','нарушений'])+' в работе транспорта'],[cnt.road,pl(cnt.road,['затруднение','затруднения','затруднений'])+' на дорогах'],[cnt.warn,pl(cnt.warn,['предупреждение','предупреждения','предупреждений'])+' властей']];
 if(lvl)stats.push([lvl+'/5','лавинная опасность']);
 Object.assign(MAPS.ch,{updated:J.time?String(J.time).replace(/[^\d:. ]/g,'').slice(0,16):MAPS.ch.updated,groups:groups.length?groups:MAPS.ch.groups,stats,areas:Array.isArray(J.areas)?J.areas:[],errors:J.errors||[],live:true})}
function loadCH(){return fetch(CHLIVE+'?v='+Math.floor(Date.now()/6e4)).then(r=>r.ok?r.json():null).then(j=>{if(j&&Array.isArray(j.items))chFromLive(j)}).catch(()=>{})}
function mapStrip(){if(chip!=='Главная'||query)return '';
 if(region==='mc')return MAPS.mc?mcTop():'';
 if(HERO[region])return heroTop(region);
 return ''}
/* «<Страна> сейчас»: one full-width band with a photo, a dark overlay and live facts */
function nowBand(k,title,time,line,stats,extra){
 return `<section class="now" aria-label="${esc(title)}"><div class="nmedia" aria-hidden="true"><img src="video/${k}.jpg" alt="" width="1280" height="720" decoding="async"><video muted loop playsinline preload="none" poster="video/${k}.jpg" data-src="video/${k}.mp4"></video></div>
  <div class="nx"><span class="kick">${esc(title)}${time?' · '+esc(time):''}</span><p class="nw" data-nw="${k}">${line}</p>${stats?`<p class="ns" data-st="${k}">${stats}</p>`:''}${extra||''}</div></section>`}
/* the band's film: starts after the page has drawn (never slows the first view), plays only while on screen,
   fades in over the photo; stays a still photo with «reduce motion» or data saver on */
let nowIO=null;
function nowFilm(){const v=document.querySelector('.now video');if(!v||v.dataset.on)return;v.dataset.on='1';
 // phones keep the still photo (the clip is about 1 MB); slow connections too
 if(matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)').matches||(navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType||''))))return;
 const go=()=>{if(!v.isConnected)return;v.src=v.dataset.src;v.playbackRate=.8;v.addEventListener('playing',()=>v.classList.add('on'),{once:true});
  nowIO?.disconnect();nowIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.1});nowIO.observe(v)};
 ('requestIdleCallback' in window?requestIdleCallback:f=>setTimeout(f,300))(go,{timeout:1200})}
function renderMap(){if(region==='uk')return renderMapUK();if(region==='mc')return renderMapMC();if(region==='il')return renderMapIL();const M=MAPS[region];
 const evs=[];M.groups.forEach(([k,,items])=>items.forEach(it=>{if(it.ll)evs.push(Object.assign(it,{k,i:evs.length}))}));
 $('#feed').innerHTML=`<section class="mapv">
  <div class="mapcard">
   <div class="mhead"><b>${M.title}</b><span class="mlive"><i class="live"></i>${M.updated}</span></div>
   <div class="lwrap"><div class="lmap" id="lmap" role="region" aria-label="Карта Швейцарии с событиями"></div><div class="ljump">${Object.keys(CHB).map((k,i)=>`<button data-chj="${k}"${i?'':' class="on"'}>${CHB[k][0]}</button>`).join('')}</div></div>
   <div class="mleg"><span><i class="k-train"></i>Поезда</span><span><i class="k-road"></i>Дороги</span><span><i class="k-warn"></i>Предупреждения</span><span><i class="k-aval"></i>${M.areas&&M.areas.length?'Лавинная опасность (районы SLF)':'Лавинная опасность 3+ (по кантонам, упрощённо)'}</span></div>
   <p class="zline">Нажмите на значок, чтобы увидеть событие.</p>
  </div>
  <div class="minfo">
   <div class="mlive"><i class="live"></i>Обновлено в ${M.updated} · каждые 5 минут</div>
   <h1 class="h">${M.title}</h1>
   <div class="mstats">${M.stats.map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
   ${M.groups.map(([k,name,items,more])=>`<h3>${name}</h3><div class="evl">${items.map(it=>`<button class="ev" ${it.ll?`data-ev="${it.i}"`:''}><span class="bd k-${k}">${esc(it.b)}</span><span><b>${esc(it.t)}</b><small>${esc(it.x)}</small></span>${it.u?`<em>${esc(it.u)}</em>`:''}</button>`).join('')}${more?`<p class="more2">${more} — <a href="${M.tg}">в Telegram</a></p>`:''}</div>`).join('')}
   <h3>Важно</h3><p>${M.note}</p>
   <p class="msrc">Источники: ${M.src}</p>
  </div></section>`;
 chLeaflet(M,evs);
}
/* Country focus (since 01.12.2026): everything outside the country is dimmed and the border is drawn,
   so the eye stays on the country. Borders: Natural Earth 1:10m (world-atlas), cut by hand into map/outline-<key>.json
   as [[ [lat,lon]… ]…] polygons (outer ring first). */
const OUTL={};
function focusCountry(m,key){
 const go=P=>{if(!m._container||!m._container.isConnected)return;
  const W=[[-89,-360],[-89,360],[89,360],[89,-360]];
  L.polygon([W,...P.map(p=>p[0])],{stroke:false,fillColor:'#000',fillOpacity:.55,interactive:false,smoothFactor:.5}).addTo(m);
  const acc=getComputedStyle(document.documentElement).getPropertyValue('--acc').trim()||'#fff';
  L.polygon(P,{color:acc,weight:2,opacity:.95,fill:false,interactive:false,smoothFactor:.5}).addTo(m)};
 (OUTL[key]||(OUTL[key]=fetch(`map/outline-${key}.json`).then(r=>r.json()))).then(go).catch(()=>{delete OUTL[key]})}

/* Swiss live map on the same dark OpenStreetMap base as Lazurka and Israel (since 01.12.2026):
   event badges (trains / roads / warnings), SLF avalanche areas, Russian city names at country zoom, jumps to the big cities.
   A live update every 5 minutes redraws the page but keeps where the reader has moved the map. */
const CHB={all:['Швейцария',[[45.8,5.9],[47.85,10.55]]],zh:['Цюрих',[[47.32,8.44],[47.43,8.63]]],ge:['Женева',[[46.15,6.06],[46.26,6.22]]],be:['Берн',[[46.91,7.37],[46.99,7.5]]],bs:['Базель',[[47.52,7.53],[47.6,7.66]]]};
const CHKIND={train:'Поезда',road:'Дороги',warn:'Предупреждение'};
const CHNAMES=new Set(['Цюрих','Женева','Базель','Берн','Лозанна','Люцерн','Лугано','Санкт-Галлен','Шаффхаузен','Сьон','Кур','Тун']);
let chMap=null,chView=null,chTok=0;
function chLeaflet(M,evs){
 const tok=++chTok;
 needLeaflet().then(()=>{const el=$('#lmap');if(!el||tok!==chTok)return;
  if(chMap){if(chMap._nwMoved)chView={c:chMap.getCenter(),z:chMap.getZoom()};try{chMap.remove()}catch(e){}chMap=null}
  if(el._leaflet_id)el._leaflet_id=undefined;
  const m=chMap=L.map(el,{zoomSnap:.5,zoomControl:false});L.control.zoom({position:innerWidth<600?'bottomleft':'topleft'}).addTo(m);m._nwMoved=!!chView;
  ['pointerdown','wheel','touchstart'].forEach(t=>el.addEventListener(t,()=>{m._nwMoved=true},{passive:true}));
  const fit=k=>m.fitBounds(CHB[k][1],{animate:false});
  chView?m.setView(chView.c,chView.z,{animate:false}):fit('all');
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osmdark',attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Natural Earth · SBB · ASTRA · SLF'}).addTo(m);focusCountry(m,'ch');
  const ro=new ResizeObserver(()=>{if(chMap!==m){ro.disconnect();return}m.invalidateSize(false);if(!m._nwMoved)fit(document.querySelector('[data-chj].on')?.dataset.chj||'all')});ro.observe(el);
  document.querySelectorAll('[data-chj]').forEach(x=>x.onclick=()=>{m._nwMoved=true;document.querySelectorAll('[data-chj]').forEach(y=>y.classList.toggle('on',y===x));m.flyToBounds(CHB[x.dataset.chj][1],{duration:.8})});
  // Russian city names while the whole country is in view (the tiles show local names)
  const names=L.layerGroup();(HERO.ch.list||[]).filter(c=>CHNAMES.has(c[0])).forEach(([n,a,c])=>L.marker([a,c],{icon:L.divIcon({className:'lic',html:`<span class="ldist">${esc(n)}</span>`,iconSize:null}),interactive:false,zIndexOffset:-1000}).addTo(names));
  const up=()=>{m.getZoom()<=8.5?names.addTo(m):names.remove()};m.on('zoomend',up);up();
  // avalanche danger: SLF areas from the AMG server, or (fallback) whole cantons
  const AR=M.areas&&M.areas.length?M.areas:null;
  if(AR)AR.filter(a=>a.poly&&a.poly.length>2).forEach(a=>{const c=(a.col||[255,150,0]).join(',');
   L.polygon(a.poly.map(([x,y])=>[y,x]),{color:`rgb(${c})`,weight:1,opacity:.8,fillColor:`rgb(${c})`,fillOpacity:.28,interactive:!!a.name}).bindTooltip(a.name?esc(a.name)+(a.level?' · '+a.level:''):'',{sticky:true}).addTo(m)});
  else if(M.aval&&M.aval.length)needD3().then(()=>fetch(M.geo)).then(r=>r.json()).then(t=>{if(chMap!==m)return;const av=new Set(M.aval);
   L.geoJSON({type:'FeatureCollection',features:topojson.feature(t,t.objects.cantons).features.filter(f=>av.has(+f.id))},{style:{color:'#d69e2e',weight:1,fillColor:'#d69e2e',fillOpacity:.22},interactive:false}).addTo(m)}).catch(()=>{});
  // events
  const mk={};
  evs.forEach(d=>{const ll=[d.ll[1],d.ll[0]],mark=L.marker(ll,{icon:L.divIcon({className:'lic',html:`<span class="bd lbadge k-${d.k}">${esc(d.b)}</span>`,iconSize:null}),title:d.t,zIndexOffset:500}).addTo(m);
   mark.bindPopup(`<div class="lpop"><small>${CHKIND[d.k]||''}</small><b>${esc(d.t)}</b><span>${esc(d.x)}${d.u?' · '+esc(d.u):''}</span></div>`,{maxWidth:260,minWidth:200});
   mark.on('popupopen',()=>document.querySelectorAll('.ev[data-ev]').forEach(e=>e.classList.toggle('on',+e.dataset.ev===d.i)));mk[d.i]=mark});
  document.querySelectorAll('.ev[data-ev]').forEach(b=>b.onclick=()=>{const k=mk[+b.dataset.ev];if(!k)return;m._nwMoved=true;el.scrollIntoView({behavior:'smooth',block:'center'});m.flyTo(k.getLatLng(),12,{duration:.8});setTimeout(()=>{if(chMap===m)k.openPopup()},850)});
  requestAnimationFrame(()=>{if(chMap!==m)return;m.invalidateSize(false);if(!chView)fit('all')})})
 .catch(e=>{console.error('map',e);const el=$('#lmap');if(el)el.innerHTML='<p class="more2" style="padding:20px">Карта не загрузилась.</p>'})}

/* ---------- Ne Mayfair Live (London & Britain) ---------- */
let UKLIVE=null;
// Base data (floods, weather) comes from the bot's file; Tube and London roads are fetched live from TfL in the browser.
function tflLive(){return import('./map/uk-core.mjs').then(m=>{const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r});
  return Promise.all([m.lines(get),m.roads(get)])}).catch(()=>null)}
// The AMG server (same job as the Ne Mayfair channel map) publishes live-uk.json to a gist every 5 min: motorways (National Highways) and floods come from there.
const UKS_URL='https://gist.githubusercontent.com/rezniklev341-create/b6997af7d51f5a673ce7978503adf4c1/raw/live-uk.json';
function ukServer(){return fetch(UKS_URL+'?v='+Math.floor(Date.now()/6e4)).then(r=>r.ok?r.json():null).catch(()=>null)}
function mergeUKS(U,S){if(!S||!Array.isArray(S.items))return;const it=S.items;
 const mw=it.filter(i=>i.sec==='motorways').map(i=>({road:i.road||'',place:i.place||'',what:i.what||'',sev:+i.sev||0,ll:(i.at||[])[0]||null})).sort((a,b)=>a.sev-b.sev);
 U.motorways={ok:true,items:mw};
 if(!(S.errors||[]).some(e=>/flood/i.test(String(e)))){const fl=it.filter(i=>i.sec==='floods');
  U.floods={ok:true,total:fl.length,severe:fl.filter(i=>i.lv===1).length,warnings:fl.filter(i=>i.lv===2).length,alerts:fl.filter(i=>i.lv>=3).length,
   items:fl.map(i=>({area:i.place||'',county:i.county||'',label:i.what||'',level:+i.lv||3,ll:(i.at||[])[0]||null}))}}}
function loadUK(){return Promise.all([fetch('map/uk-live.json?v='+Math.floor(Date.now()/6e4)).then(r=>r.ok?r.json():null).catch(()=>null),tflLive(),ukServer()]).then(([j,t,S])=>{
  if(!j&&!t&&!S)return;const U=j||{sources:{}};mergeUKS(U,S);
  if(t){U.lines=t[0];U.roads=t[1];U.updated=new Date().toISOString()}
  UKLIVE=U})}
function ukSummary(U){const b=[],ln=U.lines&&U.lines.ok?U.lines.total:null,rd=U.roads&&U.roads.ok?U.roads.items.length:null,fl=U.floods&&U.floods.ok?U.floods:null,wx=U.weather&&U.weather.ok?U.weather.total:null;
 if(ln!=null)b.push(ln?`${ln} ${pl(ln,['линия','линии','линий'])} метро с нарушениями в работе`:'метро работает без нарушений');
 if(rd)b.push(`${rd} ${pl(rd,['затруднение','затруднения','затруднений'])} на дорогах Лондона`);
 if(fl&&fl.total)b.push(fl.warnings||fl.severe?`предупреждения о наводнениях: ${fl.warnings+fl.severe}`:`в ${fl.total} ${pl(fl.total,['районе','районах','районах'])} может подняться вода`);
 const mw=U.motorways&&U.motorways.ok?U.motorways.items.length:0;if(mw)b.push(`${mw} ${pl(mw,['ограничение','ограничения','ограничений'])} движения на трассах`);
 if(wx)b.push(`${wx} ${pl(wx,['предупреждение','предупреждения','предупреждений'])} Met Office`);return b.join(' · ')}
const BORO={'Barking and Dagenham':'Баркинг','Barnet':'Барнет','Bexley':'Бексли','Brent':'Брент','Bromley':'Бромли','Camden':'Камден','City of London':'Сити','Croydon':'Кройдон','Ealing':'Илинг','Enfield':'Энфилд','Greenwich':'Гринвич','Hackney':'Хакни','Hammersmith and Fulham':'Хаммерсмит','Haringey':'Харингей','Harrow':'Хэрроу','Havering':'Хаверинг','Hillingdon':'Хиллингдон','Hounslow':'Хаунслоу','Islington':'Ислингтон','Kensington and Chelsea':'Кенсингтон','Kingston upon Thames':'Кингстон','Lambeth':'Ламбет','Lewisham':'Луишем','Merton':'Мертон','Newham':'Ньюэм','Redbridge':'Редбридж','Richmond upon Thames':'Ричмонд','Southwark':'Саутуарк','Sutton':'Саттон','Tower Hamlets':'Тауэр-Хамлетс','Waltham Forest':'Уолтем-Форест','Wandsworth':'Уондсуэрт','Westminster':'Вестминстер'};
window.NWI18N&&NWI18N.add(Object.fromEntries(Object.entries(BORO).map(([en,ru])=>[ru,en])));   // London boroughs: English names in other languages
const SMALLB=['City of London','Kensington and Chelsea','Islington','Hackney','Camden','Hammersmith and Fulham','Tower Hamlets','Southwark','Lambeth','Westminster'];
const rbadge=r=>/^M\d/.test(r)?['#0b5cad','#fff']:['#1f7a3a','#ffd800'];
/* identical Met Office warnings (one per region) collapse into one line with the number of regions */
function wxGroup(items){const c=new Map();items.forEach(x=>c.set(x.text,(c.get(x.text)||0)+1));
 return [...c].map(([t,n])=>esc(t)+(n>1?` — ${n} ${pl(n,['регион','региона','регионов'])}`:'')).join(' · ')}
function renderMapUK(){
 const U=UKLIVE,t=U?hm(U.updated,'Europe/London'):'—',L=U&&U.lines&&U.lines.ok?U.lines:null,RD=U&&U.roads&&U.roads.ok?U.roads:null,F=U&&U.floods&&U.floods.ok?U.floods:null,W=U&&U.weather&&U.weather.ok?U.weather:null,MW=U&&U.motorways&&U.motorways.ok?U.motorways:null;
 const badge=(txt,bg,fg)=>`<span class="lb2" style="background:${bg};color:${fg}">${esc(txt)}</span>`;
 const fp=n=>pl(n,['районе','районах','районах']);
 $('#feed').innerHTML=`<section class="ukv">
  <div class="ukhead"><h1>Ne Mayfair Live</h1><span class="tpill"><i></i>${t}</span></div>
  <p class="uksum">${U?ukSummary(U):'Загружаем свежие данные…'}</p>
  <div class="lwrap ukl"><div class="lmap" id="lmap" role="region" aria-label="Карта Великобритании и Лондона"></div><div class="ljump">${Object.keys(UKB).map((k,i)=>`<button data-ukj="${k}"${i?'':' class="on"'}>${UKB[k][0]}</button>`).join('')}</div></div>
  <div class="mleg ukleg2"><span><i style="background:#f59e0b;transform:rotate(45deg);border-radius:1px"></i>Трассы: ограничения</span><span><i style="background:#ef4444;transform:rotate(45deg);border-radius:1px"></i>Трассы: перекрыто</span><span><i style="background:#3b82f6"></i>Наводнение</span><span><i style="background:#8ab4ff"></i>Может подняться вода</span><span><i style="background:#fff"></i>Дороги Лондона</span></div>
  <div class="uklists">
   <section><h3>Метро, Elizabeth line, Overground</h3>${L?(L.items.length?L.items.slice(0,8).map(x=>`<div class="li">${badge(x.name,x.bg,x.fg)}<span>${esc(x.text)}</span></div>`).join('')+(L.items.length>8?`<p class="more3">ещё ${L.items.length-8} ${pl(L.items.length-8,['линия','линии','линий'])} с нарушениями в работе</p>`:''):'<p class="okl"><i class="g"></i>Все линии работают нормально</p>'):'<p class="more3">Данные загружаются</p>'}</section>
   <section><h3>Дороги Лондона</h3>${RD?(RD.items.length?RD.items.slice(0,5).map(x=>{const [bg,fg]=rbadge(x.badge);return `<div class="li tall">${badge(x.badge,bg,fg)}<span><b>${esc(x.title)}</b><small>${esc(x.text)}</small></span></div>`}).join(''):'<p class="okl"><i class="g"></i>Крупных перекрытий нет</p>'):'<p class="more3">Данные загружаются</p>'}
    <h3>Трассы</h3>${MW?(MW.items.length?MW.items.slice(0,6).map(x=>{const m=/^M/.test(x.road);return `<div class="li tall">${badge(x.road,m?'#0b5fae':'#00703c',m?'#fff':'#ffd200')}<span><b>${esc(x.what)}</b><small>${esc(x.place)}</small></span></div>`}).join('')+(MW.items.length>6?`<p class="more3">ещё ${MW.items.length-6} ${pl(MW.items.length-6,['ограничение','ограничения','ограничений'])} движения на трассах — <a href="https://t.me/NeMyfair">в Telegram</a></p>`:''):'<p class="okl"><i class="g"></i>Перекрытий на трассах нет</p>'):'<p class="more3">Данные о трассах загружаются…</p>'}</section>
   <section class="wxs">
    <div class="wx"><i class="${W&&W.total?'y':'g'}"></i><b>Погода</b><span>${W?(W.total?wxGroup(W.items):'предупреждений Met Office нет'):'—'}</span></div>
    <div class="wx"><i class="${F&&(F.severe||F.warnings)?'r':F&&F.total?'b':'g'}"></i><b>Наводнения</b><span>${F?(F.severe||F.warnings?`${F.severe+F.warnings} ${pl(F.severe+F.warnings,['предупреждение','предупреждения','предупреждений'])}, ещё в ${F.alerts} ${fp(F.alerts)} может подняться вода`:F.total?`серьёзных предупреждений нет, в ${F.total} ${fp(F.total)} может подняться вода`:'предупреждений нет'):'—'}</span></div>
    ${F&&F.items.length?`<details class="fl"><summary>Где может подняться вода</summary>${F.items.map(x=>`<p><b>${esc(x.area)}</b> · ${esc(x.county)} · ${esc(x.label)}</p>`).join('')}</details>`:''}
   </section>
  </div>
  <footer class="ukfoot"><b>ALPINE MEDIA GROUP</b><span>TfL · National Highways · Environment Agency · Met Office · обновляется каждые 5 минут</span></footer>
 </section>`;
 ukLeaflet(U);
 if(!U&&!renderMapUK.tried){renderMapUK.tried=1;loadUK().then(()=>{if(location.hash==='#uk-map')renderMapUK()})}
}
/* Britain on the same dark OpenStreetMap base (since 01.12.2026): motorways (National Highways via the AMG server),
   floods (Environment Agency) and London road closures (TfL), with jumps Britain / London. Tube lines are listed below the map. */
// all live coordinates from the AMG server and TfL come as [lon,lat]; Leaflet wants [lat,lon]
const UKB={all:['Великобритания',[[50.0,-5.8],[55.9,1.8]]],ldn:['Лондон',[[51.33,-0.45],[51.65,0.2]]]};
let ukMap=null,ukView=null,ukTok=0;
function ukLeaflet(U){
 const tok=++ukTok;
 needLeaflet().then(()=>{const el=$('#lmap');if(!el||tok!==ukTok)return;
  if(ukMap){if(ukMap._nwMoved)ukView={c:ukMap.getCenter(),z:ukMap.getZoom()};try{ukMap.remove()}catch(e){}ukMap=null}
  if(el._leaflet_id)el._leaflet_id=undefined;
  const m=ukMap=L.map(el,{zoomSnap:.5,zoomControl:false});L.control.zoom({position:innerWidth<600?'bottomleft':'topleft'}).addTo(m);m._nwMoved=!!ukView;
  ['pointerdown','wheel','touchstart'].forEach(t=>el.addEventListener(t,()=>{m._nwMoved=true},{passive:true}));
  const fit=k=>m.fitBounds(UKB[k][1],{animate:false});
  ukView?m.setView(ukView.c,ukView.z,{animate:false}):fit('all');
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osmdark',attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Natural Earth · TfL · National Highways · Environment Agency'}).addTo(m);focusCountry(m,'uk');
  const ro=new ResizeObserver(()=>{if(ukMap!==m){ro.disconnect();return}m.invalidateSize(false);if(!m._nwMoved)fit(document.querySelector('[data-ukj].on')?.dataset.ukj||'all')});ro.observe(el);
  document.querySelectorAll('[data-ukj]').forEach(x=>x.onclick=()=>{m._nwMoved=true;document.querySelectorAll('[data-ukj]').forEach(y=>y.classList.toggle('on',y===x));m.flyToBounds(UKB[x.dataset.ukj][1],{duration:.8})});
  const names=L.layerGroup();(HERO.uk.list||[]).filter(c=>!['Бат','Оксфорд','Брайтон','Ноттингем','Шеффилд','Йорк'].includes(c[0])).forEach(([n,y,x])=>L.marker([y,x],{icon:L.divIcon({className:'lic',html:`<span class="ldist">${esc(n)}</span>`,iconSize:null}),interactive:false,zIndexOffset:-1000}).addTo(names));
  const up=()=>{m.getZoom()<=7.5?names.addTo(m):names.remove()};m.on('zoomend',up);up();
  const pop=(k,t,x)=>`<div class="lpop"><small>${k}</small><b>${esc(t)}</b><span>${esc(x||'')}</span></div>`;
  const F=U&&U.floods&&U.floods.ok?U.floods.items.filter(x=>x.ll):[];
  F.forEach(d=>L.circleMarker([d.ll[1],d.ll[0]],{radius:d.level<=2?8:6,color:'#0c0c0d',weight:1.5,fillColor:d.level===1?'#ef4444':d.level===2?'#3b82f6':'#8ab4ff',fillOpacity:.9})
   .bindPopup(pop('Наводнения · Environment Agency',d.area,[d.county,d.label].filter(Boolean).join(' · ')),{maxWidth:260}).addTo(m));
  const MW=U&&U.motorways&&U.motorways.ok?U.motorways.items.filter(x=>x.ll):[];
  MW.forEach(d=>L.marker([d.ll[1],d.ll[0]],{icon:L.divIcon({className:'lic',html:`<span class="ldia" style="--c:${d.sev===0?'#ef4444':'#f59e0b'}"></span>`,iconSize:null}),title:d.road,zIndexOffset:450})
   .bindPopup(pop('Трассы · '+d.road,d.what,d.place),{maxWidth:260}).addTo(m));
  const RD=U&&U.roads&&U.roads.ok?U.roads.items.filter(x=>x.ll):[];
  RD.forEach(d=>{const [bg,fg]=rbadge(d.badge);L.marker([d.ll[1],d.ll[0]],{icon:L.divIcon({className:'lic',html:`<span class="bd lbadge" style="background:${bg};color:${fg}">${esc(d.badge)}</span>`,iconSize:null}),title:d.title,zIndexOffset:500})
   .bindPopup(pop('Дороги Лондона · TfL',d.title,d.text),{maxWidth:260}).addTo(m)});
  requestAnimationFrame(()=>{if(ukMap!==m)return;m.invalidateSize(false);if(!ukView)fit('all')})})
 .catch(e=>{console.error('map',e);const el=$('#lmap');if(el)el.innerHTML='<p class="more2" style="padding:20px">Карта не загрузилась.</p>'})}

/* ---------- zoom viewer (pinch, drag, double-tap, wheel) ---------- */
function zoomable(box,im,opt={}){
 let base=1,s=1,x=0,y=0;const pts=new Map();let pinch=null,last=null,tapT=0,moved=false;
 const W=()=>box.clientWidth,H=()=>box.clientHeight;
 function fit(){const iw=im.naturalWidth||671,ih=im.naturalHeight||839;base=Math.min(W()/iw,H()/ih);im.style.width=iw*base+'px';s=1;x=(W()-iw*base)/2;y=(H()-ih*base)/2;apply()}
 function clamp(){const w=im.offsetWidth*s,h=im.offsetHeight*s;
  x=w<=W()?(W()-w)/2:Math.min(0,Math.max(W()-w,x));y=h<=H()?(H()-h)/2:Math.min(0,Math.max(H()-h,y))}
 function apply(anim){clamp();im.style.transition=anim?'transform .25s cubic-bezier(.2,.7,.2,1)':'none';im.style.transform=`translate(${x}px,${y}px) scale(${s})`;
  box.classList.toggle('zoomed',s>1.01);opt.onzoom&&opt.onzoom(s)}
 function zoomAt(ns,cx,cy,anim){const r=box.getBoundingClientRect();cx-=r.left;cy-=r.top;ns=Math.max(1,Math.min(6,ns));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;apply(anim)}
 im.complete&&im.naturalWidth?fit():im.addEventListener('load',fit);
 const ro=new ResizeObserver(()=>fit());ro.observe(box);
 const loc=e=>{const r=box.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 box.addEventListener('pointerdown',e=>{if(e.target.closest('button,.zreset'))return;pts.set(e.pointerId,loc(e));moved=false;
  if(pts.size===2){box.setPointerCapture(e.pointerId);const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),s,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,x,y}}
  else{last=loc(e);if(s>1.01||opt.full)box.setPointerCapture(e.pointerId)}});
 box.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=loc(e);pts.set(e.pointerId,p);
  if(pts.size===2&&pinch){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
   const ns=Math.max(1,Math.min(6,pinch.s*d/pinch.d));x=mx-(pinch.mx-pinch.x)*ns/pinch.s;y=my-(pinch.my-pinch.y)*ns/pinch.s;s=ns;moved=true;apply()}
  else if(pts.size===1&&last&&(s>1.01||opt.full)){x+=p[0]-last[0];y+=p[1]-last[1];if(Math.abs(p[0]-last[0])+Math.abs(p[1]-last[1])>2)moved=true;last=p;apply()}});
 const up=e=>{const had=pts.delete(e.pointerId);if(pts.size<2)pinch=null;
  if(pts.size===1){last=[...pts.values()][0]}else if(!pts.size){last=null;
   if(had&&e.type==='pointerup'&&!moved){const now=performance.now();if(now-tapT<320){zoomAt(s>1.3?1:2.5,e.clientX,e.clientY,1);tapT=0}else tapT=now}}};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 // Safari pinch gestures (iOS) – stop the page itself from zooming over the map
 box.addEventListener('gesturestart',e=>e.preventDefault());box.addEventListener('gesturechange',e=>e.preventDefault());
 box.addEventListener('wheel',e=>{if(!opt.full&&!e.ctrlKey&&s<=1.01)return;e.preventDefault();zoomAt(s*(e.deltaY<0?1.15:.87),e.clientX,e.clientY)},{passive:false});
 return{zoomAt,reset(){s=1;apply(1)},get s(){return s},W,H,destroy(){ro.disconnect()}};
}
function openZoom(src){
 const v=document.createElement('div');v.className='zv';v.setAttribute('role','dialog');v.setAttribute('aria-label','Карта');
 v.innerHTML=`<img alt="Карта" src="${src}" draggable="false"><div class="zbar"><button data-z="in" aria-label="Приблизить">+</button><button data-z="out" aria-label="Отдалить">−</button><button data-z="x" aria-label="Закрыть">×</button></div><div class="ztip">Двумя пальцами или двойным тапом — приблизить</div>`;
 document.body.appendChild(v);document.body.style.overflow='hidden';
 const z=zoomable(v,v.querySelector('img'),{full:true});
 const close=()=>{z.destroy();v.remove();document.body.style.overflow='';removeEventListener('keydown',key)};
 const key=e=>{if(e.key==='Escape')close()};addEventListener('keydown',key);
 v.querySelector('.zbar').onclick=e=>{const b=e.target.closest('[data-z]');if(!b)return;const k=b.dataset.z;if(k==='x')close();else{const r=v.getBoundingClientRect();z.zoomAt(k==='in'?z.s*1.6:z.s/1.6,r.width/2,r.height/2,1)}};
 setTimeout(()=>{const t=v.querySelector('.ztip');if(t)t.style.opacity=0},2600);
}

/* ---------- Ne Lazurka: движ и живая карта ---------- */
MAPS.mc={title:'Лазурка Live'};
const MCTZ='Europe/Monaco',MC_COL={'Тусовки':'#ff4d8d','Афиша':'#ffb020','Нетворкинг':'#3fa9ff','Спорт':'#2ecc71'};
const mcCol=c=>MC_COL[c]||'#a9a9b2';
const MCW={};
function loadMCW(){if(MCW.t&&Date.now()-MCW.t<6e5)return Promise.resolve();
 const W='https://api.open-meteo.com/v1/forecast?latitude=43.7384,43.7034&longitude=7.4246,7.2663&current=temperature_2m,weather_code,wind_speed_10m&daily=sunset&timezone=Europe%2FParis&forecast_days=1';
 const S='https://marine-api.open-meteo.com/v1/marine?latitude=43.72&longitude=7.43&current=sea_surface_temperature,wave_height&timezone=Europe%2FParis';
 return Promise.all([fetch(W).then(r=>r.json()),fetch(S).then(r=>r.json()).catch(()=>null),loadAir()]).then(([w,s])=>{const a=Array.isArray(w)?w:[w];
  Object.assign(MCW,{mc:a[0]&&a[0].current,nice:a[1]&&a[1].current,sunset:a[0]&&a[0].daily&&a[0].daily.sunset&&a[0].daily.sunset[0],sea:s&&s.current,t:Date.now()})}).catch(()=>{})}
// thin line icons (no emoji)
const IC=(d,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICP={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
 part:'<path d="M8 3.5v1.3M3.3 8H4.6M4.7 4.7l.9.9M12.4 5.6l.9-.9"/><path d="M5.4 10.6A3.5 3.5 0 0 1 11.6 7"/><path d="M8.5 19.5h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.2A2.9 2.9 0 0 0 8.5 19.5z"/>',
 cloud:'<path d="M7 19h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.6A3.2 3.2 0 0 0 7 19z"/>',
 fog:'<path d="M4 9h16M3 13h18M5 17h14"/>',
 rain:'<path d="M7 15h10.5a3.8 3.8 0 0 0 .4-7.6A5.7 5.7 0 0 0 6.9 9 3 3 0 0 0 7 15z"/><path d="M9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>',
 snow:'<path d="M7 14h10.5a3.8 3.8 0 0 0 .4-7.6A5.7 5.7 0 0 0 6.9 8 3 3 0 0 0 7 14z"/><path d="M9 18h.01M12 20h.01M15 18h.01"/>',
 storm:'<path d="M7 14h10.5a3.8 3.8 0 0 0 .4-7.6A5.7 5.7 0 0 0 6.9 8 3 3 0 0 0 7 14z"/><path d="M12.5 15.5 10.5 19h3l-2 3.5"/>',
 sea:'<path d="M2.5 9c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5M2.5 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5M2.5 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5"/>',
 sunset:'<path d="M5 17a7 7 0 0 1 14 0M2.5 17h19M12 4.5v3.5M9.5 6.5 12 4l2.5 2.5M4.7 10.2l1.4 1M19.3 10.2l-1.4 1M4 21h16"/>',
 air:'<path d="M3 8h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 16h8"/>',
 uv:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
 tram:'<rect x="6" y="4.5" width="12" height="12.5" rx="2.5"/><path d="M6 11h12M9.5 2.5h5M12 2.5v2M8.5 14h.01M15.5 14h.01M8 17l-2 3.5M16 17l2 3.5"/>'};
const wKey=c=>c==null?'cloud':c===0?'sun':c<=2?'part':c===3?'cloud':c<=48?'fog':c<=67?'rain':c<=77?'snow':c<=82?'rain':'storm';
const wIc=c=>'';   // no weather pictograms: the numbers say it
const deg=v=>v==null?'—':Math.round(v)+'°';
function mcWxLine(){if(!MCW.t)return 'погода, море и события на карте';
 const b=[];if(MCW.mc)b.push(`Монако ${deg(MCW.mc.temperature_2m)}`);if(MCW.nice)b.push(`Ницца ${deg(MCW.nice.temperature_2m)}`);
 if(MCW.sea&&MCW.sea.sea_surface_temperature!=null)b.push(`море ${deg(MCW.sea.sea_surface_temperature)}`);return b.join(' · ')}
function mcWxTiles(){const t=[];
 if(MCW.mc)t.push([deg(MCW.mc.temperature_2m),'Монако сейчас',wIc(MCW.mc.weather_code)]);
 if(MCW.nice)t.push([deg(MCW.nice.temperature_2m),'Ницца сейчас',wIc(MCW.nice.weather_code)]);
 if(MCW.sea&&MCW.sea.sea_surface_temperature!=null)t.push([deg(MCW.sea.sea_surface_temperature),'море'+(MCW.sea.wave_height!=null?`, волна ${MCW.sea.wave_height.toFixed(1).replace('.',',')} м`:''),'']);
 if(MCW.sunset)t.push([MCW.sunset.slice(11,16),'закат','']);
 if(MCW.air){const q=MCW.air.european_aqi,u=MCW.air.uv_index;if(q!=null)t.push([Math.round(q),'воздух (AQI) — '+(q<=20?'отличный':q<=40?'хороший':q<=60?'средний':q<=80?'плохой':'очень плохой'),'']);if(u!=null)t.push([u.toFixed(1).replace('.',','),'UV-индекс'+(u>=6?' — нужен крем':u>=3?' — умеренный':' — низкий'),''])}
 return t.length?t.map(([n,l,i])=>`<div class="wt">${i||''}<b>${n}</b><span>${l}</span></div>`).join(''):'<div><b>…</b><span>загружаем погоду</span></div>'}
function mcPaint(){document.querySelectorAll('.mcwx,[data-nw=mc]').forEach(e=>e.textContent=mcWxLine());document.querySelectorAll('.mcwt').forEach(e=>e.innerHTML=mcWxTiles())}
/* events (posts with start/end) for the countries that have them: the strip in the feed and the date pins on the map */
const EVTZ={mc:'Europe/Monaco',il:'Asia/Jerusalem'};
const evList=k=>(DATA[k]||[]).filter(p=>p.start&&new Date(p.end||p.start)>Date.now()).sort((a,b)=>new Date(a.start)-new Date(b.start));
const mcEvents=()=>evList('mc');
const mcNow=p=>p.start&&new Date(p.start)<=Date.now()&&Date.now()<new Date(p.end||p.start);
function mcDate(p,tz=MCTZ){const d=new Date(p.start),parts=DTF('ru-RU',{timeZone:tz,day:'numeric',month:'short'}).formatToParts(d),g=t=>(parts.find(x=>x.type===t)||{}).value||'';return [g('day'),g('month').replace('.','')]}   // day and month together: «3 июл», not the standalone «июль»
function mcCard(p,tz=MCTZ){const [d,m]=mcDate(p,tz),now=mcNow(p);
 return `<a class="ev2" href="#${p.id}">${pic(p,'eth',240,180)}<span class="kick">${now?'Идёт сейчас':`${d} ${m}`} · ${esc(p.cat)}</span><span class="st">${T(p.title)}</span><span class="meta">${esc(p.place||p.city)}</span></a>`}
function mcTop(){const ev=mcEvents(),n=ev.filter(mcNow).length;loadMCW().then(mcPaint);
 return nowBand('mc','Лазурка сейчас','',esc(mcWxLine()),`${n?`${n} ${pl(n,['событие идёт','события идут','событий идут'])} сейчас · `:''}${ev.length} ${pl(ev.length,['событие','события','событий'])} на карте`,`<div class="nrow"><a class="btn" href="#mc-map">Открыть карту событий</a></div>`)}
/* upcoming events: one strip, after the news on top (stories first, listings second) */
function mcEventsStrip(k='mc'){const ev=evList(k);return ev.length?`<section class="grp evs" aria-labelledby="evh"><h2 class="sec" id="evh">Ближайшие события</h2><div class="evrow">${ev.slice(0,8).map(p=>mcCard(p,EVTZ[k])).join('')}</div></section>`:''}
/* ---------- «<Страна> сейчас»: video hero on top of each live feed (not Lazurka, it has its own).
   Weather for three main cities, or the reader's own place first ("мой город": list, search or geolocation),
   the live-map counters and «Карта». To add a channel: a HERO entry + video/<key>.mp4 via video/sources.json. ---------- */
const HERO={
 ch:{title:'Швейцария сейчас',cc:'ch',tz:'Europe/Zurich',
  main:[['Цюрих',47.3769,8.5417],['Женева',46.2044,6.1432],['Лугано',46.0037,8.9511]],
  list:[['Цюрих',47.3769,8.5417],['Женева',46.2044,6.1432],['Базель',47.5596,7.5886],['Берн',46.948,7.4474],['Лозанна',46.5197,6.6323],['Люцерн',47.0502,8.3093],['Лугано',46.0037,8.9511],['Санкт-Галлен',47.4245,9.3767],['Винтертур',47.4988,8.7237],['Биль',47.1368,7.2468],['Тун',46.758,7.628],['Цуг',47.1662,8.5155],['Аарау',47.3904,8.0457],['Шаффхаузен',47.6973,8.6349],['Фрибур',46.8065,7.1619],['Невшатель',46.99,6.9293],['Монтрё',46.4312,6.9107],['Сьон',46.2331,7.3606],['Кур',46.8508,9.532],['Локарно',46.1709,8.7995],['Интерлакен',46.6863,7.8632],['Давос',46.8027,9.836],['Церматт',46.0207,7.7491],['Санкт-Мориц',46.4908,9.8355]],
  time:()=>MAPS.ch.updated||'',
  stats:()=>(MAPS.ch.stats||[]).filter(([n])=>n&&n!=='0').slice(0,2).map(([n,l])=>`${n} ${l}`).join(' · ')||'поезда, дороги, лавины и предупреждения'},
 uk:{title:'Великобритания сейчас',cc:'gb',tz:'Europe/London',
  main:[['Лондон',51.5074,-0.1278],['Манчестер',53.4808,-2.2426],['Эдинбург',55.9533,-3.1883]],
  list:[['Лондон',51.5074,-0.1278],['Манчестер',53.4808,-2.2426],['Бирмингем',52.4862,-1.8904],['Эдинбург',55.9533,-3.1883],['Глазго',55.8642,-4.2518],['Ливерпуль',53.4084,-2.9916],['Лидс',53.8008,-1.5491],['Бристоль',51.4545,-2.5879],['Кембридж',52.2053,0.1218],['Оксфорд',51.752,-1.2577],['Брайтон',50.8225,-0.1372],['Ньюкасл',54.9783,-1.6178],['Шеффилд',53.3811,-1.4701],['Ноттингем',52.9548,-1.1581],['Кардифф',51.4816,-3.1791],['Белфаст',54.5973,-5.9301],['Абердин',57.1497,-2.0943],['Бат',51.3811,-2.359],['Йорк',53.959,-1.0815],['Саутгемптон',50.9097,-1.4044]],
  time:()=>UKLIVE?hm(UKLIVE.updated,'Europe/London'):'',
  stats:()=>UKLIVE?ukSummary(UKLIVE).split(' · ').slice(0,2).join(' · '):'метро, дороги, погода, наводнения'},
 il:{title:'Израиль сейчас',cc:'il',tz:'Asia/Jerusalem',
  main:[['Тель-Авив',32.0853,34.7818],['Иерусалим',31.7683,35.2137],['Хайфа',32.794,34.9896]],
  list:[['Тель-Авив',32.0853,34.7818],['Иерусалим',31.7683,35.2137],['Хайфа',32.794,34.9896],['Беэр-Шева',31.2518,34.7913],['Ашдод',31.8044,34.6553],['Ришон-ле-Цион',31.973,34.7925],['Петах-Тиква',32.0871,34.8875],['Нетания',32.3215,34.8532],['Герцлия',32.1663,34.8433],['Рамат-Ган',32.0823,34.8106],['Холон',32.0158,34.7874],['Бат-Ям',32.0171,34.7454],['Ашкелон',31.6688,34.5743],['Реховот',31.8928,34.8113],['Модиин',31.8969,35.0095],['Кфар-Саба',32.175,34.9069],['Раанана',32.1848,34.8713],['Хадера',32.434,34.919],['Кармиэль',32.9171,35.2952],['Акко',32.9281,35.0818],['Нагария',33.0059,35.0941],['Тверия',32.7959,35.531],['Арад',31.2589,35.2128],['Эйлат',29.5577,34.9519]],
  time:()=>hebDate(),
  stats:()=>shabbatLine(),html:true},
 ae:{title:'ОАЭ сейчас',cc:'ae',tz:'Asia/Dubai',
  main:[['Дубай',25.2048,55.2708],['Абу-Даби',24.4539,54.3773],['Шарджа',25.3463,55.4209]],
  list:[['Дубай',25.2048,55.2708],['Абу-Даби',24.4539,54.3773],['Шарджа',25.3463,55.4209],['Аджман',25.4052,55.5136],['Рас-эль-Хайма',25.8007,55.9762],['Фуджейра',25.1288,56.3265],['Умм-эль-Кайвайн',25.5647,55.5552],['Эль-Айн',24.2075,55.7447],['Дубай Марина',25.0805,55.1403],['Пальма Джумейра',25.1124,55.139],['Даунтаун Дубай',25.1972,55.2744]],
  time:()=>'в Дубае '+hm(new Date().toISOString(),'Asia/Dubai'),
  stats:()=>'Погода, цены, транспорт и события Эмиратов'}};
/* Ne Shabbat: Hebrew date and the coming Shabbat (candle lighting: Jerusalem sunset −40 min, Tel Aviv −20; end ≈ sunset +40),
   from Open-Meteo sunset times, no key. Hanukkah nights from a small table. */
const HEBM={'тишрей':'тишрея','хешван':'хешвана','кислев':'кислева','тевет':'тевета','шеват':'швата','адар':'адара','адар I':'адара I','адар II':'адара II','нисан':'нисана','ияр':'ияра','сиван':'сивана','таммуз':'таммуза','ав':'ава','элул':'элула'};
function hebDate(){if(LANG!=='ru')try{return new Intl.DateTimeFormat(NWI18N.LOC+'-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jerusalem'}).format(new Date()).replace(/ AM$/,'')}catch(e){return ''}try{const p=new Intl.DateTimeFormat('ru-RU-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jerusalem'}).formatToParts(new Date()),g=t=>(p.find(x=>x.type===t)||{}).value||'',m=g('month');return `${g('day')} ${HEBM[m]||m} ${g('year')}`}catch(e){return ''}}
const SHB={};
function loadShabbat(){if(SHB.t&&Date.now()-SHB.t<36e5)return Promise.resolve();
 return fetch('https://api.open-meteo.com/v1/forecast?latitude=31.7683,32.0853&longitude=35.2137,34.7818&daily=sunset&timezone=Asia%2FJerusalem&past_days=1&forecast_days=9').then(r=>r.json()).then(w=>{const a=Array.isArray(w)?w:[w];
  const off=s=>{const o=a[0].utc_offset_seconds||0,h=Math.abs(o)/3600|0,m=Math.abs(o)/60%60;return s+(o<0?'-':'+')+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')};
  SHB.t=Date.now();SHB.d=a[0].daily.time;SHB.jer=a[0].daily.sunset.map(x=>new Date(off(x)));SHB.ta=a[1].daily.sunset.map(x=>new Date(off(x)))}).catch(()=>{})}
const HANUKKAH=[['2026-12-04','2026-12-12'],['2027-12-24','2028-01-01']];
const CANDLE='<path d="M9 21h6M10 21v-9h4v9"/><path d="M12 8.5c-1.4-1-1.4-2.8 0-4.5 1.4 1.7 1.4 3.5 0 4.5z"/>';
function shabbatLine(){const now=Date.now(),il=d=>DTF('ru-RU',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit'}).format(d);let out='';
 if(SHB.d){for(let i=0;i<SHB.d.length-1;i++){if(new Date(SHB.d[i]+'T12:00:00Z').getUTCDay()!==5)continue;
   const cj=new Date(SHB.jer[i]-40*6e4),ct=new Date(SHB.ta[i]-20*6e4),end=new Date(+SHB.jer[i+1]+40*6e4);if(end<now)continue;
   out=now>=+ct?`Сейчас шаббат, исход около ${il(end)}`:`Шаббат: свечи в пятницу ${il(cj)} Иерусалим, ${il(ct)} Тель-Авив · исход около ${il(end)}`;break}}
 if(!out)out='Время зажигания свечей загружается';
 for(const [a,b] of HANUKKAH){const s=new Date(a+'T16:00:00+02:00'),e=new Date(b+'T18:00:00+02:00');
  if(now>=+s&&now<=+e){out+=` · Ханука, ${Math.floor((now-s)/864e5)+1}-я свеча`;break}
  const today=DTF('en-CA',{timeZone:'Asia/Jerusalem'}).format(new Date()),dd=Math.round((Date.parse(a)-Date.parse(today))/864e5);
  if(dd===0){out+=' · Ханука начинается сегодня вечером';break}if(dd>0&&dd<=10){out+=` · Ханука через ${dd} ${pl(dd,['день','дня','дней'])}`;break}}
 return esc(out)}
const HW={};let heroFound=[];
const myKey=r=>'nwCity_'+r;
function heroMine(r){const H=HERO[r];try{let c=JSON.parse(localStorage.getItem(myKey(r))||'null');
  if(!c&&r==='ch'){const o=JSON.parse(localStorage.getItem('nwCityCH')||'null');const f=o&&H.list.find(x=>x[0]===o);if(f)c=f}
  return Array.isArray(c)&&c.length===3?c:null}catch(e){return null}}
function heroCities(r){const H=HERO[r],m=heroMine(r);return m?[m,...H.main.filter(x=>x[0]!==m[0])].slice(0,3):H.main}
const HWP={};   // one request at a time per country and city set (the band is drawn twice while the news arrive)
function loadHW(r){const H=HERO[r],L=heroCities(r),key=r+L.map(x=>x[0]).join();if(HW[r]&&HW[r].key===key&&Date.now()-HW[r].t<6e5)return Promise.resolve();
 if(HWP[key])return HWP[key];
 return HWP[key]=fetch(`https://api.open-meteo.com/v1/forecast?latitude=${L.map(x=>x[1].toFixed(3)).join()}&longitude=${L.map(x=>x[2].toFixed(3)).join()}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(H.tz)}`).then(x=>x.json()).then(w=>{const a=Array.isArray(w)?w:[w];
  HW[r]={key,t:Date.now(),v:L.map((c,i)=>[c[0],a[i]&&a[i].current&&a[i].current.temperature_2m])}}).catch(()=>{}).finally(()=>{delete HWP[key]})}
function heroWx(r){const L=heroCities(r),W=HW[r];if(!W||W.key!==r+L.map(x=>x[0]).join())return L.map(c=>c[0]).join(' · ');return W.v.map(([n,t])=>t==null?n:`${n} ${deg(t)}`).join(' · ')}
function heroPaint(r){document.querySelectorAll(`.chwx[data-r="${r}"]`).forEach(e=>e.textContent=heroWx(r))}
const PIN='<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>';
function heroTop(r){const H=HERO[r],mp=!!MAPS[r];loadHW(r).then(()=>heroPaint(r));const m=heroMine(r);
 if(r==='il')loadShabbat().then(()=>document.querySelectorAll('[data-st="il"]').forEach(e=>e.innerHTML=shabbatLine()));
 return nowBand(r,H.title,H.time(),`<span class="chwx" data-r="${r}">${esc(heroWx(r))}</span>`,H.html?H.stats():esc(H.stats()),
  `<div class="nrow"><button type="button" class="lnk" data-city="${r}" aria-haspopup="true">${m?'Мой город: '+esc(m[0]):'Выбрать свой город'}</button>${mp?`<a class="btn" href="#${r}-map">Открыть карту</a>`:''}</div>`)}
function chCityMenu(anchor){document.querySelector('.chmenu')?.remove();const r=anchor.dataset.city,H=HERO[r];heroFound=[];
 const m=document.createElement('div');m.className='chmenu';m.dataset.r=r;
 m.innerHTML=`<button data-cgeo>Определить по геолокации</button>
  <input class="chq" type="search" placeholder="Найти свой город или деревню" autocomplete="off"><div class="chres"></div><div class="chmsg" hidden></div>
  <div class="chlist">${H.list.map((c,i)=>`<button data-cset="${i}">${c[0]}</button>`).join('')}</div>`+(heroMine(r)?'<button data-cset="-1">Сбросить</button>':'');
 document.body.appendChild(m);const b=anchor.getBoundingClientRect();m.style.left=Math.max(10,Math.min(innerWidth-250,b.left))+'px';m.style.top=(b.bottom+scrollY+6)+'px';
 let tm;m.querySelector('.chq').addEventListener('input',e=>{clearTimeout(tm);const q=e.target.value.trim();tm=setTimeout(()=>heroSearch(m,r,q),650)});
 setTimeout(()=>addEventListener('click',function off(e){if(!e.target.closest('.chmenu')){m.remove();removeEventListener('click',off,true)}},true),0)}
function heroMsg(m,t){const e=m.querySelector('.chmsg');e.hidden=!t;e.textContent=t||''}
/* place name from OpenStreetMap (Nominatim, free, no key; only called on the reader's own request) */
const osmName=a=>a&&(a.village||a.town||a.city||a.hamlet||a.suburb||a.municipality);
function heroSearch(m,r,q){const box=m.querySelector('.chres');if(q.length<3){box.innerHTML='';return}
 fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&countrycodes=${HERO[r].cc}&accept-language=ru&q=${encodeURIComponent(q)}`).then(x=>x.json()).then(a=>{
  heroFound=a.map(p=>{const n=osmName(p.address)||p.name;return n?[n,+p.lat,+p.lon,p.address&&(p.address.state||p.address.county)||'']:null}).filter(Boolean).filter((p,i,A)=>A.findIndex(x=>x[0]===p[0]&&x[3]===p[3])===i);
  box.innerHTML=heroFound.length?heroFound.map((p,i)=>`<button data-cfound="${i}"><span>${esc(p[0])}<small>${esc(p[3])}</small></span></button>`).join(''):'<div class="chmsg">Ничего не нашли</div>'}).catch(()=>{box.innerHTML='<div class="chmsg">Поиск сейчас недоступен</div>'})}
function heroSet(r,c){try{c?localStorage.setItem(myKey(r),JSON.stringify(c)):localStorage.removeItem(myKey(r));if(r==='ch')localStorage.removeItem('nwCityCH')}catch(e){}document.querySelector('.chmenu')?.remove();route()}
function chGeo(){const m=document.querySelector('.chmenu');if(!m)return;const r=m.dataset.r,H=HERO[r];
 if(!navigator.geolocation){heroMsg(m,'Геолокация недоступна, выберите город из списка');return}heroMsg(m,'Определяем…');
 navigator.geolocation.getCurrentPosition(p=>{const {latitude:a,longitude:o}=p.coords;
  const near=()=>H.list.map(c=>[c,Math.hypot(c[1]-a,(c[2]-o)*Math.cos(a*Math.PI/180))]).sort((x,y)=>x[1]-y[1])[0];
  fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&accept-language=ru&lat=${a.toFixed(4)}&lon=${o.toFixed(4)}`).then(x=>x.json()).then(j=>{
   const ad=j&&j.address;if(ad&&ad.country_code&&ad.country_code!==H.cc){heroMsg(m,'Похоже, вы сейчас не здесь — выберите город из списка');return}
   const n=osmName(ad);if(n)heroSet(r,[n,+a.toFixed(3),+o.toFixed(3)]);else{const b=near();if(b[1]<0.6)heroSet(r,b[0]);else heroMsg(m,'Не получилось — выберите город из списка')}})
  .catch(()=>{const b=near();if(b&&b[1]<0.6)heroSet(r,b[0]);else heroMsg(m,'Не получилось — выберите город из списка')})},
  ()=>heroMsg(m,'Нет доступа к геолокации — найдите город поиском'),{timeout:10000,maximumAge:6e5})}
function needLeaflet(){if(window.L)return Promise.resolve();return needLeaflet.p||(needLeaflet.p=new Promise((ok,no)=>{
 // wait for BOTH the stylesheet and the script: a map built before leaflet.css applies measures itself wrong (grey tiles, wrong view)
 const c=document.createElement('link');c.rel='stylesheet';c.href='leaflet/leaflet.css';const css=new Promise(r=>{c.onload=c.onerror=r});document.head.appendChild(c);
 const js=new Promise((r,x)=>{const s=document.createElement('script');s.src='leaflet/leaflet.js';s.onload=r;s.onerror=x;document.head.appendChild(s)});
 Promise.all([css,js]).then(()=>{try{Object.assign(L.Control.Zoom.prototype.options,{zoomInTitle:tr('Приблизить'),zoomOutTitle:tr('Отдалить')})}catch(e){}ok()},no)}))}
const MCB={mc:[[43.7265,7.4105],[43.7485,7.4395]],nice:[[43.690,7.245],[43.712,7.285]],all:[[43.684,7.235],[43.752,7.447]]};
let mcf='Всё',mcMap=null,mcLayer=null,mcMk={};
const MCF={'Всё':p=>1,'Движ':p=>['Тусовки','Афиша','Нетворкинг'].includes(p.cat),'Тусовки':p=>p.cat==='Тусовки','Афиша':p=>p.cat==='Афиша','Нетворкинг':p=>p.cat==='Нетворкинг','Спорт':p=>p.cat==='Спорт','Новости':p=>!p.start&&!['Тусовки','Афиша','Нетворкинг'].includes(p.cat)};
// a post whose «end» (or «start», for events without an end) is in the past is over: it leaves the maps (David, 18.12.2026)
const gone=p=>{const e=p.end||p.start;return !!e&&new Date(e)<=Date.now()};
function mcPins(){const fresh=p=>!gone(p)&&(p.start||Date.now()-new Date(p.date)<14*864e5&&!['Тусовки','Афиша','Нетворкинг'].includes(p.cat));   // a party or show without a date is a report of something already over
 return DATA.mc.filter(p=>p.geo&&fresh(p)&&MCF[mcf](p))}
function mcEvRow(p){const [d,m]=p.start?mcDate(p):['',''],now=mcNow(p);
 return `<button class="ev" data-mcev="${p.id}"><span class="bd mcb" style="--c:${mcCol(p.cat)}">${now?'сейчас':p.start?`${d} ${m}`:esc(p.cat)}</span><span><b>${esc(p.title)}</b><small>${esc(p.place||p.city)}${p.when?' · '+esc(p.when):''}</small></span></button>`}
function renderMapMC(){const ev=mcEvents(),now=ev.filter(mcNow),next=ev.filter(p=>!mcNow(p)),news=DATA.mc.filter(p=>!p.start&&p.geo&&!gone(p)&&Date.now()-new Date(p.date)<7*864e5).slice(0,8);
 $('#feed').innerHTML=`<section class="mapv mcmapv">
  <div class="mapcard"><div class="mhead"><b>Лазурка Live</b><span class="mlive"><i class="live"></i><span class="mcwx">${mcWxLine()}</span></span></div>
   <div class="mcfl">${Object.keys(MCF).map(k=>`<button class="${k===mcf?'on':''}" data-mcf="${k}">${k}</button>`).join('')}</div>
   <div class="lwrap"><div class="lmap" id="lmap"></div><div class="ljump"><button data-mcj="mc" class="on">Монако</button><button data-mcj="nice">Ницца</button><button data-mcj="all">Всё</button></div><button class="ltr on" id="ltr">Транспорт live <b id="ltrn"></b></button></div>
   <div class="mleg">${Object.entries(MC_COL).map(([k,c])=>`<span><i style="background:${c}"></i>${k}</span>`).join('')}<span><i style="background:#a9a9b2"></i>Новости</span><span><i class="lnow"></i>Идёт сейчас</span><span><i style="background:#fff;border:2px solid #D20A11"></i>Трамвай / автобус Ниццы live</span></div>
   <p class="zline">Нажмите на точку, чтобы открыть событие. Карта — Монако и Ницца.</p></div>
  <div class="minfo"><div class="mlive"><i class="live"></i>Погода и море — в реальном времени · события обновляются дважды в день</div>
   <h1 class="h">Лазурка Live</h1><div class="mstats mcwt">${mcWxTiles()}</div>
   <h3>Сейчас идёт</h3><div class="evl">${now.length?now.map(mcEvRow).join(''):'<p class="more2">Прямо сейчас ничего — смотрите, что дальше.</p>'}</div>
   <h3>Ближайшие события</h3><div class="evl">${next.map(mcEvRow).join('')||'<p class="more2">Скоро добавим новые.</p>'}</div>
   ${news.length?`<h3>Новости недели на карте</h3><div class="evl">${news.map(mcEvRow).join('')}</div>`:''}
   <p class="msrc">Карта © OpenStreetMap · транспорт Ниццы — Lignes d'Azur (открытые данные, обновление каждые 20 с) · погода, море, воздух и UV — Open-Meteo · события — по источникам в каждой статье</p></div></section>`;
 document.querySelectorAll('[data-mcf]').forEach(b=>b.onclick=()=>{mcf=b.dataset.mcf;document.querySelectorAll('[data-mcf]').forEach(x=>x.classList.toggle('on',x===b));mcDraw()});
 document.querySelectorAll('[data-mcev]').forEach(b=>b.onclick=()=>{const p=DATA.mc.find(x=>x.id===b.dataset.mcev);if(!p)return;
  if(!mcMk[p.id]){mcf='Всё';document.querySelectorAll('[data-mcf]').forEach(x=>x.classList.toggle('on',x.dataset.mcf==='Всё'));mcDraw()}
  $('#lmap').scrollIntoView({behavior:'smooth',block:'center'});const m=mcMk[p.id];if(m&&mcMap){mcMap.flyTo(m.getLatLng(),15,{duration:.8});setTimeout(()=>m.openPopup(),850)}});
 loadMCW().then(mcPaint);
 needLeaflet().then(()=>{const el=$('#lmap');if(!el)return;if(mcMap){mcMap.remove();mcMap=null}
  mcMap=L.map(el,{zoomSnap:.5,attributionControl:true}).fitBounds(MCB.mc);
  {const m=mcMap,b=()=>document.querySelector('[data-mcj].on')?.dataset.mcj||'mc';let moved=false;['pointerdown','wheel','touchstart'].forEach(t=>el.addEventListener(t,()=>{moved=true},{passive:true}));document.querySelectorAll('[data-mcj]').forEach(x=>x.addEventListener('click',()=>{moved=false}));   // the map box changes size (fonts, phone toolbar, 62vh): re-measure, and re-fit while the user hasn't moved it
   const ro=new ResizeObserver(()=>{if(mcMap!==m||!el.isConnected){ro.disconnect();return}m.invalidateSize(false);if(!moved)m.fitBounds(MCB[b()]||MCB.mc,{animate:false})});ro.observe(el);requestAnimationFrame(()=>{if(mcMap!==m||!el.isConnected)return;m.invalidateSize(false);if(!moved)m.fitBounds(MCB.mc,{animate:false})})}
  document.querySelectorAll('[data-mcj]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-mcj]').forEach(x=>x.classList.toggle('on',x===b));mcMap.flyToBounds(MCB[b.dataset.mcj],{duration:.8})});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osmdark',attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · транспорт Ниццы: Lignes d\'Azur (open data)'}).addTo(mcMap);
  mcDistricts();mcTransit();
  mcDraw()}).catch(()=>{const el=$('#lmap');if(el)el.innerHTML='<p class="more2" style="padding:20px">Карта не загрузилась.</p>'})}
function mcDraw(){if(!mcMap)return;if(mcLayer)mcLayer.remove();mcLayer=L.layerGroup().addTo(mcMap);mcMk={};const seen={};
 const pop=p=>`${p.img?`<img src="${esc(sized(p.img,'t'))}" alt="" loading="lazy">`:''}<small style="color:${mcCol(p.cat)}">${esc(p.cat)}${p.when?' · '+esc(p.when):''}</small><b>${esc(p.title)}</b><span>${esc(p.place||p.city)}</span><a href="#${p.id}">Читать</a>`;
 const pins=mcPins(),evs=pins.filter(p=>p.start).sort((a,b)=>(mcNow(b)-mcNow(a))||new Date(a.start)-new Date(b.start)),groups=[];
 // events close together (≈150 m) share one pin: the soonest date, «+2» for the rest, all of them in the popup
 for(const p of evs){const g=groups.find(g=>Math.hypot(g.ll[0]-p.geo[0],(g.ll[1]-p.geo[1])*.72)<.0014);if(g)g.ps.push(p);else groups.push({ll:p.geo,ps:[p]})}
 for(const g of groups){const p=g.ps[0],now=mcNow(p),c=mcCol(p.cat),[d,m]=mcDate(p),more=g.ps.length-1;
  const html=`<span class="lpin${now?' now':''}" style="--c:${c}">${now?'сейчас':`${d} ${m}`}${more?` <i>+${more}</i>`:''}</span>`;
  const mk=L.marker(g.ll,{icon:L.divIcon({className:'lic',html,iconSize:null}),title:g.ps.map(x=>x.title).join(' · '),zIndexOffset:now?600:500}).addTo(mcLayer);
  mk.bindPopup(`<div class="lpop${more?' lmany':''}">${g.ps.map((x,i)=>i?`<hr>${pop({...x,img:null})}`:pop(x)).join('')}</div>`,{maxWidth:260,minWidth:220,maxHeight:360});
  g.ps.forEach(x=>{mcMk[x.id]=mk})}
 for(const p of pins.filter(p=>!p.start)){const k=p.geo.join(),n=seen[k]=(seen[k]||0)+1,ll=[p.geo[0]+(n-1)*.0009,p.geo[1]+(n-1)*.0011];
  const mk=L.marker(ll,{icon:L.divIcon({className:'lic',html:`<span class="ldot" style="--c:${mcCol(p.cat)}"></span>`,iconSize:null}),title:p.title}).addTo(mcLayer);
  mk.bindPopup(`<div class="lpop">${pop(p)}</div>`,{maxWidth:260,minWidth:220});mcMk[p.id]=mk}}

const MCD=[['Монако-Вилль',43.7312,7.4205],['Ла-Кондамин',43.7362,7.4198],['Монте-Карло',43.7407,7.4282],['Фонвьей',43.7283,7.4152],['Ларвотто',43.7462,7.4338],['Монегетти',43.7368,7.4142],['Сен-Мишель',43.7428,7.4232],['Порт Эркюль',43.7348,7.4238],
 ['Старая Ницца',43.6968,7.2763],['Порт Лимпиа',43.6958,7.2862],['Английская наб.',43.6928,7.2545],['пл. Массена',43.6978,7.2705],['Симье',43.7195,7.2765],['Либерасьон',43.7135,7.2615],['Мон-Борон',43.6965,7.2985]];
function mcDistricts(){const g=L.layerGroup();MCD.forEach(([n,a,b])=>L.marker([a,b],{icon:L.divIcon({className:'lic',html:`<span class="ldist">${n}</span>`,iconSize:null}),interactive:false,zIndexOffset:-1000}).addTo(g));
 const up=()=>{mcMap.getZoom()>=13.5?g.addTo(mcMap):g.remove()};mcMap.on('zoomend',up);up()}
// --- Nice buses & trams, live (GTFS-RT through our Cloudflare relay) ---
let NT=null,ntOn=true,ntLayer=null,ntTimer=null;
function pbVehicles(buf){const b=new Uint8Array(buf),dv=new DataView(b.buffer),td=new TextDecoder();
 const vi=p=>{let r=0,s=1,c;do{c=b[p++];r+=(c&127)*s;s*=128}while(c&128);return[r,p]};
 const walk=(s,e,cb)=>{let p=s;while(p<e){let k;[k,p]=vi(p);const f=k>>>3,w=k&7;
  if(w===0){let v;[v,p]=vi(p);cb(f,v)}else if(w===5){cb(f,dv.getFloat32(p,true));p+=4}else if(w===1){cb(f,dv.getFloat64(p,true));p+=8}
  else if(w===2){let l;[l,p]=vi(p);cb(f,[p,p+l]);p+=l}else return}};
 const str=r=>td.decode(b.subarray(r[0],r[1])),out=[];
 walk(0,b.length,(f,v)=>{if(f!==2)return;const o={};walk(v[0],v[1],(f2,v2)=>{if(f2!==4)return;
  walk(v2[0],v2[1],(f3,v3)=>{if(f3===1)walk(v3[0],v3[1],(f4,v4)=>{if(f4===5)o.r=str(v4);if(f4===6)o.d=v4});
   if(f3===2)walk(v3[0],v3[1],(f4,v4)=>{if(f4===1)o.lat=v4;if(f4===2)o.lng=v4;if(f4===3)o.b=v4});
   if(f3===8)walk(v3[0],v3[1],(f4,v4)=>{if(f4===1)o.id=str(v4)});if(f3===5)o.ts=v3})});if(o.lat)out.push(o)});return out}
function mcTransit(){if(!mcMap)return;
 const relay=(localStorage.getItem('nwRelay')||LIVE_RELAY||'').replace(/\/?$/,'/');
 const lines=NT?Promise.resolve(NT):fetch('map/nice-transit.json').then(r=>r.json()).then(j=>NT=j).catch(()=>null);
 lines.then(j=>{if(!j||!mcMap||mcTransit.drawn===mcMap)return;mcTransit.drawn=mcMap;
  j.trams.forEach(t=>L.polyline(t.p,{color:t.c||'#fff',weight:4,opacity:.85,interactive:false}).addTo(mcMap))});
 const tick=()=>{if(!mcMap||!document.getElementById('lmap')){clearInterval(ntTimer);ntTimer=null;return}
  if(!ntOn||!relay||document.hidden)return;
  Promise.all([lines,fetch(relay+'?t=nice').then(r=>r.ok?r.arrayBuffer():Promise.reject())]).then(([j,buf])=>{
   const vs=pbVehicles(buf),R2=(j&&j.routes)||{};if(ntLayer)ntLayer.remove();ntLayer=L.layerGroup().addTo(mcMap);
   vs.forEach(v=>{const rt=R2[v.r]||{n:v.r||'?',t:3,c:'#9a9aa1'},tram=rt.t===0;
    L.marker([v.lat,v.lng],{icon:L.divIcon({className:'lic',html:`<span class="lveh${tram?' tram':''}" style="--c:${rt.c||'#9a9aa1'}">${esc(rt.n)}</span>`,iconSize:null}),zIndexOffset:tram?300:100})
     .bindPopup(`<div class="lpop"><small style="color:${rt.c}">${tram?'Трамвай':'Автобус'} ${esc(rt.n)}</small><b>${esc(rt.l||'')}</b><span>Lignes d'Azur · положение обновлено ${v.ts?DTF('ru-RU',{timeZone:MCTZ,hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date(v.ts*1000)):'только что'}</span></div>`,{maxWidth:240}).addTo(ntLayer)});
   const n=$('#ltrn');if(n)n.textContent=vs.length?`· ${vs.length}`:''}).catch(()=>{const n=$('#ltrn');if(n)n.textContent='· нет данных'})};
 const bt=$('#ltr');if(bt)bt.onclick=()=>{ntOn=!ntOn;bt.classList.toggle('on',ntOn);if(!ntOn&&ntLayer){ntLayer.remove();ntLayer=null;$('#ltrn').textContent=''}else tick()};
 clearInterval(ntTimer);tick();ntTimer=setInterval(tick,2e4)}
// --- air quality and UV (Open-Meteo, no key) ---
function loadAir(){return fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=43.7384&longitude=7.4246&current=european_aqi,uv_index&timezone=Europe%2FParis').then(r=>r.json()).then(j=>{MCW.air=j.current}).catch(()=>{})}
setInterval(()=>{if(location.hash==='#mc-map'||(location.hash==='#mc'&&chip==='Главная')){MCW.t=0;loadMCW().then(mcPaint)}},6e5);

/* ---------- Ne Shabbat: «Израиль Live» map. Open sources, no keys:
   news pins from shabbat.json (geo), weather in 6 cities + Mediterranean and Red Sea (Open-Meteo), air and UV (Open-Meteo),
   Shabbat times (loadShabbat), earthquakes of the last 30 days (USGS, M2+), light rail lines (OpenStreetMap via Overpass, cached 7 days) ---------- */
MAPS.il={title:'Израиль Live'};
/* Israel map (David, 25.12.2026): events (Афиша, Нетворкинг, Спорт) and road/transport news only; other news stay in the feed */
const IL_COL={'Афиша':'#ffb020','Нетворкинг':'#3fa9ff','Спорт':'#2ecc71','Транспорт':'#ff8a3d','ДТП':'#ff5a5f'};
const ilCol=c=>IL_COL[c==='Происшествия'?'ДТП':c]||'#a9a9b2';
const IL_TR=/ДТП|авари|столкнов|дорог|шоссе|трасс|автобус|поезд|трамва|метро|пробк|перекр|светофор/i;
const ilTraffic=p=>!p.start&&(p.cat==='Транспорт'||(p.cat==='Происшествия'&&IL_TR.test(p.title+' '+(p.paras||[]).join(' '))));
const ILC=[['Тель-Авив',32.0853,34.7818],['Иерусалим',31.7683,35.2137],['Хайфа',32.794,34.9896],['Беэр-Шева',31.2518,34.7913],['Эйлат',29.5577,34.9519],['Тверия',32.7922,35.5312]];
const ILL=[['Ашдод',31.8044,34.6553],['Назарет',32.6996,35.3035],['Мёртвое море',31.45,35.47],['Нетания',32.3215,34.8532]];
const ILB={ta:[[32.03,34.74],[32.14,34.86]],jer:[[31.73,35.16],[31.82,35.26]],haifa:[[32.76,34.95],[32.84,35.06]],all:[[29.45,34.25],[33.35,35.9]]};
const ILW={};let ilf='Всё',ilMap=null,ilLayer=null,ilMk={},ilQuakes=null;
const ILF={'Всё':p=>1,'Афиша':p=>p.cat==='Афиша','Нетворкинг':p=>p.cat==='Нетворкинг','Спорт':p=>p.cat==='Спорт','Транспорт':p=>!p.start};
function loadILW(){if(ILW.t&&Date.now()-ILW.t<6e5)return Promise.resolve();
 const la=ILC.map(c=>c[1]).join(','),lo=ILC.map(c=>c[2]).join(',');
 const W=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FJerusalem&forecast_days=1`;
 const S='https://marine-api.open-meteo.com/v1/marine?latitude=32.08,29.53&longitude=34.74,34.97&current=sea_surface_temperature,wave_height&timezone=Asia%2FJerusalem';
 const A='https://air-quality-api.open-meteo.com/v1/air-quality?latitude=32.0853&longitude=34.7818&current=european_aqi,uv_index&timezone=Asia%2FJerusalem';
 return Promise.all([fetch(W).then(r=>r.json()),fetch(S).then(r=>r.json()).catch(()=>null),fetch(A).then(r=>r.json()).catch(()=>null),loadShabbat()]).then(([w,s,a])=>{
  const ws=Array.isArray(w)?w:[w],ss=s?(Array.isArray(s)?s:[s]):[];
  Object.assign(ILW,{c:ws.map(x=>x&&x.current),sea:ss.map(x=>x&&x.current),air:a&&a.current,t:Date.now()})}).catch(()=>{})}
const aqiWord=v=>v==null?'—':v<=20?'отличный':v<=40?'хороший':v<=60?'средний':v<=80?'плохой':'очень плохой';
function ilWxLine(){const c=ILW.c&&ILW.c[0];return c?`Тель-Авив ${deg(c.temperature_2m)} · море ${deg(ILW.sea&&ILW.sea[0]&&ILW.sea[0].sea_surface_temperature)}`:'погода, море и события на карте'}
function ilTiles(){const t=[],c=ILW.c||[];
 ILC.forEach(([n],i)=>{if(c[i])t.push([deg(c[i].temperature_2m),n])});
 const s=ILW.sea||[];if(s[0])t.push([deg(s[0].sea_surface_temperature),'Средиземное море']);if(s[1])t.push([deg(s[1].sea_surface_temperature),'Красное море, Эйлат']);
 if(ILW.air){t.push([String(Math.round(ILW.air.european_aqi??0)),'воздух в Тель-Авиве: '+aqiWord(ILW.air.european_aqi)]);t.push([String(Math.round(ILW.air.uv_index??0)),'UV-индекс'])}
 return t.map(([n,l])=>`<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}
function ilPaint(){document.querySelectorAll('.ilwx').forEach(e=>e.textContent=ilWxLine());document.querySelectorAll('.ilwt').forEach(e=>e.innerHTML=ilTiles());
 document.querySelectorAll('.ilshb').forEach(e=>e.innerHTML=shabbatLine());
 if(ilMap&&ilMap._wx){ilMap._wx.clearLayers();(ILW.c||[]).forEach((c,i)=>{if(!c)return;const [n,a,b]=ILC[i];
  L.marker([a,b],{icon:L.divIcon({className:'lic',html:`<span class="ilwxm"><b>${deg(c.temperature_2m)}</b>${esc(n)}</span>`,iconSize:null}),interactive:false,zIndexOffset:-500}).addTo(ilMap._wx)})}}
function ilPins(){return (DATA.il||[]).filter(p=>p.geo&&!gone(p)&&(p.start?new Date(p.end||p.start)>Date.now():ilTraffic(p)&&Date.now()-new Date(p.date)<7*864e5)&&ILF[ilf](p))}
function ilEvRow(p){const [d,m]=mcDate(p,'Asia/Jerusalem');return `<button class="ev" data-ilev="${p.id}"><span class="bd mcb" style="--c:${ilCol(p.cat)}">${mcNow(p)?'сейчас':`${d} ${m}`}</span><span><b>${esc(p.title)}</b><small>${esc(p.cat)} · ${esc(p.place||p.city)}${p.when?' · '+esc(p.when):''}</small></span></button>`}
function ilRow(p){return `<button class="ev" data-ilev="${p.id}"><span class="bd mcb" style="--c:${ilCol(p.cat)}">${esc(p.cat)}</span><span><b>${esc(p.title)}</b><small>${esc(p.place||p.city)} · ${when(p.date,'Asia/Jerusalem')}</small></span></button>`}
function loadQuakes(){if(ilQuakes)return Promise.resolve(ilQuakes);
 const st=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
 return fetch(`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${st}&minlatitude=29&maxlatitude=33.6&minlongitude=33.8&maxlongitude=36.4&minmagnitude=2&orderby=time`)
  .then(r=>r.json()).then(j=>ilQuakes=(j.features||[]).map(f=>({m:f.properties.mag,t:f.properties.time,ll:[f.geometry.coordinates[1],f.geometry.coordinates[0]],d:f.geometry.coordinates[2]}))).catch(()=>ilQuakes=[])}
function loadRail(){return fetch('map/il-rail.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({}))}

// --- Israel trains live (Ministry of Transport SIRI via Hasadna Open Bus, through our Cloudflare relay ?t=iltrains, every 30 s) ---
const HECITY={'נהריה':'Нагария','עכו':'Акко','חיפה':'Хайфа','קריית מוצקין':'Кирьят-Моцкин','קריית חיים':'Кирьят-Хаим','כרמיאל':'Кармиэль','בית שאן':'Бейт-Шеан','עפולה':'Афула','יקנעם עילית':'Йокнеам','מגדל העמק':'Мигдаль-ха-Эмек','בנימינה':'Биньямина','בנימינה-גבעת עדה':'Биньямина','חדרה':'Хадера','קיסריה':'Кейсария','נתניה':'Нетания','הרצליה':'Герцлия','רעננה':'Раанана','כפר סבא':'Кфар-Саба','הוד השרון':'Ход-ха-Шарон','ראש העין':'Рош-ха-Аин','פתח תקווה':'Петах-Тиква','בני ברק':'Бней-Брак','תל אביב יפו':'Тель-Авив','תל אביב -יפו':'Тель-Авив','תל אביב':'Тель-Авив','חולון':'Холон','בת ים':'Бат-Ям','ראשון לציון':'Ришон-ле-Цион','לוד':'Лод','רמלה':'Рамла','מודיעין מכבים רעות':'Модиин','מודיעין':'Модиин','נמל תעופה בן גוריון':'аэропорт Бен-Гурион','ירושלים':'Иерусалим','בית שמש':'Бейт-Шемеш','רחובות':'Реховот','יבנה':'Явне','אשדוד':'Ашдод','אשקלון':'Ашкелон','שדרות':'Сдерот','נתיבות':'Нетивот','אופקים':'Офаким','קריית גת':'Кирьят-Гат','באר שבע':'Беэр-Шева','דימונה':'Димона','להבים':'Лехавим','כפר יהושע':'Кфар-Иешуа','נצרת עילית':'Ноф-ха-Галиль','ערד':'Арад'};
function heTo(l){if(!l)return '';const to=(l.split('<->')[1]||l).trim();const city=to.split('-').pop().trim();return HECITY[city]||HECITY[to]||city}
let ilTr=null,ilTrOn=true,ilTrTimer=null;
function ilTrains(m){
 const relay=(localStorage.getItem('nwRelay')||LIVE_RELAY||'').replace(/\/?$/,'/');
 const tick=()=>{if(ilMap!==m||!document.getElementById('lmap')){clearInterval(ilTrTimer);ilTrTimer=null;return}
  if(!ilTrOn||!relay||document.hidden)return;
  Promise.all([fetch(relay+'?t=iltrains').then(r=>r.ok?r.json():Promise.reject()),loadShabbat()]).then(([j])=>{if(ilMap!==m)return;
   if(ilTr)ilTr.remove();ilTr=L.layerGroup().addTo(m);
   const tm=x=>DTF('ru-RU',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit'}).format(new Date(x));
   (j.v||[]).forEach(v=>{const to=heTo(v.l);
    L.marker([v.lat,v.lng],{icon:L.divIcon({className:'lic',html:`<span class="ltrain" style="--r:${(v.b||0)}deg"><i></i></span>`,iconSize:null}),zIndexOffset:700,title:to?'Поезд → '+to:'Поезд'})
     .bindPopup(`<div class="lpop"><small style="color:#5aa9ff">Поезд Israel Railways</small><b>${to?'→ '+esc(to):'Поезд'}</b><span>${v.s!=null?`${Math.round(v.s)} км/ч · `:''}положение на ${tm(v.at)}</span><span>Данные Минтранса Израиля через Open Bus (Ха-Садна), задержка 1–2 мин</span></div>`,{maxWidth:250}).addTo(ilTr)});
   const n=$('#iltn');if(n){const shb=/^Сейчас шаббат/.test(shabbatLine());n.textContent=j.v&&j.v.length?`· ${j.v.length}`:shb?'· шаббат, не ходят':'· сейчас нет'}
   ILNOW.tr=j.v&&j.v.length?`${j.v.length} в пути`:/^Сейчас шаббат/.test(shabbatLine())?'шаббат, не ходят':'сейчас не ходят';ilNowPaint()})
  .catch(()=>{const n=$('#iltn');if(n)n.textContent='· нет данных'})};
 const bt=$('#iltr');if(bt)bt.onclick=()=>{ilTrOn=!ilTrOn;bt.classList.toggle('on',ilTrOn);if(!ilTrOn&&ilTr){ilTr.remove();ilTr=null;$('#iltn').textContent=''}else tick()};
 clearInterval(ilTrTimer);tick();ilTrTimer=setInterval(tick,3e4)}
/* «Израиль сейчас» (04.12.2026, David: the Swiss idea — what is happening right now, on the map — for Israel too).
   Weather warnings: official IMS RSS through our worker (?t=ilwarn), turned into Russian here. Roads: TomTom incidents through the
   worker (?t=ilroads), only once David has put the free TomTom key into the worker's secrets. */
const ILW_LV={Yellow:['Жёлтое','#e0b100'],Orange:['Оранжевое','#f08a24'],Red:['Красное','#e5484d']};
const ILW_T=[[/SWIMMING DANGER/i,'опасно купаться'],[/HIGH SEA|ROUGH SEA|HIGH WAVES/i,'сильное волнение на море'],[/HEAT WAVE/i,'волна жары'],[/HEAT STRESS/i,'жара'],[/EXTREME TEMPERATURE/i,'экстремальная жара'],[/THUNDERSTORM/i,'грозы'],[/STRONG WIND|GALE/i,'сильный ветер'],[/FLASH FLOOD/i,'паводки'],[/FLOOD/i,'подтопления'],[/HEAVY RAIN/i,'сильный дождь'],[/SNOW/i,'снег'],[/FROST/i,'заморозки'],[/FIRE/i,'пожароопасность'],[/DUST|SAND/i,'пыльная буря'],[/FOG/i,'туман'],[/COLD/i,'сильный холод']];
const ILW_A=[['All of Israel','весь Израиль',null],['Mediterranean Sea','Средиземное море',[32.4,34.55]],['Sea of Galilee','Кинерет',[32.82,35.59]],['Kinneret','Кинерет',[32.82,35.59]],['Dead Sea','Мёртвое море',[31.5,35.45]],['Red Sea','Красное море',[29.5,34.95]],['Eilat','Эйлат',[29.56,34.95]],['Golan','Голаны',[33.0,35.75]],['Upper Galilee','Верхняя Галилея',[33.0,35.45]],['Lower Galilee','Нижняя Галилея',[32.72,35.4]],['Galilee','Галилея',[32.9,35.4]],['Carmel','Кармель',[32.7,35.03]],['Northern Coast','северное побережье',[32.8,34.98]],['Northern Valleys','северные долины',[32.6,35.35]],['Jordan Valley','Иорданская долина',[32.2,35.55]],['Judean Desert Margins','край Иудейской пустыни',[31.6,35.25]],['Judean Desert','Иудейская пустыня',[31.55,35.3]],['Eastern Samaria','восточная Самария',[32.15,35.4]],['Southern Samaria','южная Самария',[32.05,35.2]],['Samaria','Самария',[32.2,35.2]],['Center Mountains','горы центра',[31.8,35.15]],['Jerusalem','Иерусалим',[31.78,35.21]],['Coastal Plain','прибрежная равнина',[32.0,34.82]],['Shfela','Шфела',[31.75,34.9]],['North Western Negev','северо-западный Негев',[31.35,34.45]],['Western Negev','западный Негев',[31.25,34.5]],['Northern Negev','северный Негев',[31.25,34.8]],['Eastern Negev','восточный Негев',[31.0,35.1]],['Southern Negev','южный Негев',[30.3,34.9]],['Negev Mountain','горы Негева',[30.6,34.8]],['Negev','Негев',[30.8,34.8]],['Arava','Арава',[30.4,35.15]],['Gush Dan','Гуш-Дан (Тель-Авив)',[32.07,34.8]],['Northern Sharon','северный Шарон',[32.42,34.9]],['Southern Sharon','южный Шарон',[32.2,34.87]],['Sharon','Шарон',[32.3,34.88]],['Judean foothills','Иудейские предгорья',[31.7,34.95]],['Judean Mountains','Иудейские горы',[31.75,35.1]],['North Coast','северное побережье',[32.85,35.05]],['Northern Coastal Plain','север прибрежной равнины',[32.5,34.92]],['Southern Coastal Plain','юг прибрежной равнины',[31.75,34.65]],['Central Coastal Plain','центр прибрежной равнины',[32.05,34.8]],['Western Galilee','Западная Галилея',[32.98,35.2]],['Hula Valley','долина Хула',[33.1,35.6]],['Jezreel Valley','Изреельская долина',[32.6,35.3]],['Beit She\'an Valley','долина Бейт-Шеана',[32.5,35.5]],['Lachish','Лахиш',[31.55,34.8]],['Center','центр',[32.05,34.85]],['North','север',[32.95,35.3]],['South','юг',[30.9,34.8]]];
function ilWarnParse(w){const x=(w.d||w.t||'').replace(/\s+/g,' '),lv=(x.match(/\b(Yellow|Orange|Red)\b/)||[])[1];if(!lv)return null;
 const ty=(ILW_T.find(([re])=>re.test(x))||[0,'погодное предупреждение'])[1];
 const ar=(x.match(/ in (.+?)(?: on | from |\.|$)/)||[])[1]||'';let rest=ar;const areas=[];
 for(const [en,ru,ll] of ILW_A.slice().sort((a,b)=>b[0].length-a[0].length)){const re=new RegExp('\\b'+en+'(\\s*-\\s*(North|South|East|West))?\\b','i');if(re.test(rest)){areas.push([ru,ll]);rest=rest.replace(re,'')}}
 const now=new Date(),ref=new Date(Date.parse(w.at||'')||Date.now()),Y=ref.getFullYear(),dm=s=>{const [d,m]=s.split('/').map(Number);const y=[Y-1,Y,Y+1].sort((a,b)=>Math.abs(new Date(a,m-1,d)-ref)-Math.abs(new Date(b,m-1,d)-ref))[0];return [y,m,d]};   // the year closest to when IMS published it
 const on=(x.match(/\b(?:on|from) (\d{1,2}\/\d{1,2})/)||[])[1],un=x.match(/until (?:(\d{1,2}\/\d{1,2}) )?(\d{1,2})(?::(\d\d))? ?LT/);
 const fr=x.match(/from (?:(\d{1,2}\/\d{1,2}) )?(\d{1,2})(?::\d\d)? until/);
 let end=null,txt='';
 if(un&&(un[1]||on)){const [y,m,d]=dm(un[1]||on);end=new Date(`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}T${String(un[2]).padStart(2,'0')}:${un[3]||'00'}:00${m>=4&&m<=10?'+03:00':'+02:00'}`);   // Israel summer time Apr–Oct
  const f=fr&&(fr[1]||on);txt=(f?`с ${f.replace('/','.')}${fr&&fr[2]?' '+fr[2]+':00':''} `:'')+`до ${(un[1]||on).replace('/','.')} ${un[2]}:00`}
 const pub=Date.parse(w.at||'');
 if(end?end<now:!(pub&&now-pub<864e5))return null;
 return {lv,ty,areas,txt,c:ILW_LV[lv][1],n:ILW_LV[lv][0]}}
const ILR_K={1:'Авария',2:'Туман',3:'Опасно',4:'Дождь',5:'Гололёд',6:'Пробка',7:'Перекрыта полоса',8:'Дорога перекрыта',9:'Дорожные работы',10:'Ветер',11:'Подтопление',14:'Сломанная машина'};
const ILR_E=[[/stationary traffic/i,'стоячая пробка'],[/queuing traffic/i,'очередь машин'],[/slow traffic/i,'медленное движение'],[/heavy traffic/i,'плотное движение'],[/road closed|closed/i,'перекрыто'],[/accident/i,'авария'],[/roadworks|road works/i,'дорожные работы'],[/lane closed|lanes? closed/i,'перекрыта полоса'],[/broken down/i,'сломанная машина']];
const ilEv=e=>{const f=ILR_E.find(([re])=>re.test(e));return f?f[1]:e};
let ilWl=null,ilRl=null,ILNOW={};
function ilNowPaint(){const el=$('#ilnow');if(!el)return;const n=ILNOW;
 const row=(k,t,v,go)=>`<button class="iln" ${go?`data-iljump="${go}"`:''}><span class="bd lbadge ${k}" style="transform:none">${t}</span><span>${v}</span></button>`;
 el.innerHTML=row('k-train','Поезда',n.tr!=null?n.tr:'…')+row('k-road','Дороги',n.rd!=null?n.rd:'…','ilrl')+row('k-warn','Предупреждения',n.wr!=null?n.wr:'…','ilwl')+row('k-quake','Землетрясения',n.qk!=null?n.qk:'…','ilql');
 el.querySelectorAll('[data-iljump]').forEach(b=>b.onclick=()=>{const t=document.getElementById(b.dataset.iljump);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})}
function ilWarn(m){const relay=(localStorage.getItem('nwRelay')||LIVE_RELAY||'').replace(/\/?$/,'/');if(!relay)return;
 fetch(relay+'?t=ilwarn').then(r=>r.ok?r.json():Promise.reject()).then(j=>{if(ilMap!==m)return;
  const seen=new Set(),ws=(j.w||[]).map(ilWarnParse).filter(w=>w&&!seen.has(w.ty+w.areas.map(a=>a[0]).join())&&seen.add(w.ty+w.areas.map(a=>a[0]).join()));
  if(ilWl)ilWl.remove();ilWl=L.layerGroup().addTo(m);
  const RANK={Yellow:1,Orange:2,Red:3},byA={};
  ws.forEach(w=>w.areas.filter(a=>a[1]).forEach(([ru,ll])=>{(byA[ru]=byA[ru]||{ll,ws:[]}).ws.push(w)}));
  Object.entries(byA).forEach(([ru,a])=>{const top=a.ws.slice().sort((x,y)=>RANK[y.lv]-RANK[x.lv])[0];
   L.marker(a.ll,{icon:L.divIcon({className:'lic',html:`<span class="lwarn" style="--c:${top.c}">!</span>`,iconSize:null}),zIndexOffset:600,title:ru})
    .bindPopup(`<div class="lpop"><small>Погодные предупреждения · ${esc(ru)}</small>${a.ws.map(w=>`<b style="color:${w.c}">${esc(w.ty[0].toUpperCase()+w.ty.slice(1))}</b><span>${w.n} · ЦГМ Израиля${w.txt?' · '+esc(w.txt):''}</span>`).join('')}</div>`,{maxWidth:260}).addTo(ilWl)});
  ILNOW.wr=ws.length?String(ws.length):'нет';ilNowPaint();
  const l=$('#ilwlist');if(l)l.innerHTML=ws.length?ws.map(w=>`<div class="ev"><span class="lwarn" style="--c:${w.c};transform:none">!</span><span><b>${esc(w.ty[0].toUpperCase()+w.ty.slice(1))}</b><small>${esc(w.areas.map(a=>a[0]).join(', ')||'Израиль')}${w.txt?' · '+esc(w.txt):''}</small></span></div>`).join(''):'<p class="more2">Сейчас предупреждений нет.</p>'})
 .catch(()=>{ILNOW.wr='нет данных';ilNowPaint();const l=$('#ilwlist');if(l)l.innerHTML='<p class="more2">Данные ЦГМ сейчас недоступны.</p>'})}
/* the TomTom key sits in the worker of the rezniklev341 Cloudflare account (same code, built from this repository) */
const ROADS_RELAY='https://ne-world.rezniklev341.workers.dev/';
// a point inside Israel's outline (Natural Earth 1:10m, map/outline-il.json): TomTom's boxes also reach Egypt, Jordan and Lebanon
const inPoly=(p,P)=>P.some(poly=>{const r=poly[0];let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a1,b1]=r[i],[a2,b2]=r[j];if((b1>p[1])!==(b2>p[1])&&p[0]<(a2-a1)*(p[1]-b1)/(b2-b1)+a1)c=!c}return c});
function ilRoads(m){
 Promise.all([fetch(ROADS_RELAY+'?t=ilroads').then(r=>r.status===503?{need:1}:r.ok?r.json():Promise.reject()),(OUTL.il||(OUTL.il=fetch('map/outline-il.json').then(r=>r.json()))).catch(()=>null)])
 .then(([j,P])=>{if(j.i)j.i=j.i.filter(i=>(!P||inPoly(i.ll,P))&&!/^[A-Z]/.test(i.r||''));return j})/* Israeli roads are numbers; «M50» is Egypt or Jordan */.then(j=>{if(ilMap!==m)return;
  const l=$('#ilrlist');
  if(j.need){ILNOW.rd='скоро';ilNowPaint();if(l)l.innerHTML='<p class="more2">Пробки, аварии и перекрытия появятся здесь совсем скоро.</p>';return}
  const is=(j.i||[]).filter(i=>i.m>=2||[1,8].includes(i.k)).sort((a,b)=>(b.d||0)-(a.d||0));
  if(ilRl)ilRl.remove();ilRl=L.layerGroup().addTo(m);
  const lab=i=>ILR_K[i.k]||'Дорога',min=i=>i.d>=60?` · +${Math.round(i.d/60)} мин`:'';
  is.forEach(i=>L.marker(i.ll,{icon:L.divIcon({className:'lic',html:`<span class="bd lbadge k-road">${esc(i.r||(i.k===1?'!':'·'))}</span>`,iconSize:null}),zIndexOffset:500,title:lab(i)})
   .bindPopup(`<div class="lpop"><small style="color:#f08a5d">${lab(i)}${i.r?' · трасса '+esc(i.r):''}</small><b>${esc(i.e.map(ilEv).join(', ')||lab(i))}${min(i)}</b><span>${esc([i.f,i.to].filter(Boolean).join(' → '))}</span><span>Данные TomTom</span></div>`,{maxWidth:260}).addTo(ilRl));
  const jam=is.filter(i=>i.k===6).length,oth=is.length-jam;
  ILNOW.rd=is.length?`${jam?jam+' '+pl(jam,['пробка','пробки','пробок']):''}${jam&&oth?' · ':''}${oth?oth+' '+pl(oth,['событие','события','событий']):''}`:'свободно';ilNowPaint();
  if(l)l.innerHTML=is.length?is.slice(0,10).map(i=>`<div class="ev"><span class="bd mcb k-road" style="--c:#c2410c">${esc(i.r||'!')}</span><span><b>${lab(i)}${min(i)}</b><small>${esc([i.f,i.to].filter(Boolean).join(' → ')||i.e.map(ilEv).join(', '))}</small></span></div>`).join(''):'<p class="more2">На дорогах свободно.</p>'})
 .catch(e=>{console.warn('il roads',e);ILNOW.rd='нет данных';ilNowPaint()})}
function renderMapIL(){const all=(DATA.il||[]).filter(p=>p.geo&&!gone(p)),evs=all.filter(p=>p.start&&new Date(p.end||p.start)>Date.now()).sort((a,b)=>new Date(a.start)-new Date(b.start)),trf=all.filter(p=>ilTraffic(p)&&Date.now()-new Date(p.date)<7*864e5);ILNOW={};
 $('#feed').innerHTML=`<section class="mapv mcmapv ilmapv">
  <div class="mapcard"><div class="mhead"><b>Израиль Live</b><span class="mlive"><i class="live"></i><span class="ilwx">${ilWxLine()}</span></span></div>
   <div class="mcfl">${Object.keys(ILF).map(k=>`<button class="${k===ilf?'on':''}" data-ilf="${k}">${k}</button>`).join('')}</div>
   <div class="lwrap"><div class="lmap" id="lmap"></div><div class="ljump"><button data-ilj="all" class="on">Израиль</button><button data-ilj="ta">Тель-Авив</button><button data-ilj="jer">Иерусалим</button><button data-ilj="haifa">Хайфа</button></div><div class="ltrs"><button class="ltr on" id="iltr">Поезда live <b id="iltn"></b></button><button class="ltr on" id="ilq">Землетрясения <b id="ilqn"></b></button></div></div>
   <div class="mleg">${Object.entries(IL_COL).map(([k,c])=>`<span><i style="background:${c}"></i>${k}</span>`).join('')}<span><i class="lnow"></i>Идёт сейчас</span><span><i style="background:transparent;border:2px solid #fff"></i>Землетрясение M2+ за 30 дней</span><span><i style="background:#5aa9ff;border:2px solid #fff"></i>Поезд live</span><span><i style="background:#7d8aa3;border-radius:1px;height:2px;width:14px"></i>Железная дорога</span><span><i style="background:#e33b3b;border-radius:1px;height:3px;width:14px"></i>Лёгкое метро</span></div>
   <p class="zline">Метки с датой — события, точки — транспорт и ДТП. Цифры на карте — погода сейчас.</p></div>
  <div class="minfo"><div class="mlive"><i class="live"></i>Погода, море и воздух — в реальном времени · события и дороги обновляются дважды в день</div>
   <h1 class="h">Израиль Live</h1>
   <p class="ilshbp"><span class="ilshb">${shabbatLine()}</span></p>
   <div class="mstats ilwt">${ilTiles()}</div>
   <h3>Израиль сейчас</h3><div class="ilnow" id="ilnow"></div>
   <h3 id="ilwl">Погодные предупреждения</h3><div class="evl" id="ilwlist"><p class="more2">Загружаем данные ЦГМ…</p></div>
   <h3 id="ilrl">Дороги</h3><div class="evl" id="ilrlist"><p class="more2">Загружаем…</p></div>
   <h3>Ближайшие события</h3><div class="evl">${evs.map(ilEvRow).join('')||'<p class="more2">Скоро добавим новые.</p>'}</div>
   ${trf.length?`<h3>Транспорт и ДТП</h3><div class="evl">${trf.map(ilRow).join('')}</div>`:''}
   <h3 id="ilql">Землетрясения за 30 дней</h3><div class="evl" id="ilqlist"><p class="more2">Загружаем данные USGS…</p></div>
   <p class="msrc">Карта, железная дорога и лёгкое метро © OpenStreetMap · поезда live — данные Минтранса Израиля через Open Bus (Ха-Садна), задержка 1–2 мин · погода, море, воздух и UV — Open-Meteo · землетрясения — USGS · время шаббата рассчитано по закату (Open-Meteo) · события и новости — по источникам в каждой статье</p></div></section>`;
 document.querySelectorAll('[data-ilf]').forEach(b=>b.onclick=()=>{ilf=b.dataset.ilf;document.querySelectorAll('[data-ilf]').forEach(x=>x.classList.toggle('on',x===b));ilDraw()});
 document.querySelectorAll('[data-ilev]').forEach(b=>b.onclick=()=>{const m=ilMk[b.dataset.ilev];if(!m){ilf='Всё';document.querySelectorAll('[data-ilf]').forEach(x=>x.classList.toggle('on',x.dataset.ilf==='Всё'));ilDraw()}
  $('#lmap').scrollIntoView({behavior:'smooth',block:'center'});const mk=ilMk[b.dataset.ilev];if(mk&&ilMap){ilMap.flyTo(mk.getLatLng(),13,{duration:.8});setTimeout(()=>mk.openPopup(),850)}});
 loadILW().then(ilPaint);
 needLeaflet().then(()=>{const el=$('#lmap');if(!el)return;if(ilMap){ilMap.remove();ilMap=null}
  ilMap=L.map(el,{zoomSnap:.5,zoomControl:false}).fitBounds(ILB.all);const m=ilMap;L.control.zoom({position:innerWidth<600?'bottomleft':'topleft'}).addTo(m);let moved=false;
  ['pointerdown','wheel','touchstart'].forEach(t=>el.addEventListener(t,()=>{moved=true},{passive:true}));
  const b=()=>document.querySelector('[data-ilj].on')?.dataset.ilj||'all';
  const ro=new ResizeObserver(()=>{if(ilMap!==m||!el.isConnected){ro.disconnect();return}m.invalidateSize(false);if(!moved)m.fitBounds(ILB[b()],{animate:false})});ro.observe(el);
  document.querySelectorAll('[data-ilj]').forEach(x=>x.onclick=()=>{moved=false;document.querySelectorAll('[data-ilj]').forEach(y=>y.classList.toggle('on',y===x));m.flyToBounds(ILB[x.dataset.ilj],{duration:.8})});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osmdark',attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Natural Earth · USGS · Open-Meteo'}).addTo(m);focusCountry(m,'il');
  // Russian city names at country zoom (the tiles show local names)
  const names=L.layerGroup();ILL.forEach(([n,a,c])=>L.marker([a,c],{icon:L.divIcon({className:'lic',html:`<span class="ldist">${n}</span>`,iconSize:null}),interactive:false,zIndexOffset:-1000}).addTo(names));
  const up=()=>{m.getZoom()<=10?names.addTo(m):names.remove()};m.on('zoomend',up);up();
  m._wx=L.layerGroup().addTo(m);
  loadRail().then(j=>{if(ilMap!==m)return;(j.rail||[]).forEach(w=>L.polyline(w,{color:'#7d8aa3',weight:2,opacity:.8,interactive:false}).addTo(m));(j.lines||[]).forEach(l=>l.w.forEach(w=>L.polyline(w,{color:l.c,weight:4,opacity:.9}).bindTooltip(esc(l.n),{sticky:true}).addTo(m)))});
  ilTrains(m);ilWarn(m);ilRoads(m);ilNowPaint();
  const qLayer=L.layerGroup().addTo(m);let qOn=true;
  loadQuakes().then(qs=>{if(ilMap!==m)return;const n=$('#ilqn');if(n)n.textContent=qs.length?'· '+qs.length:'· 0';
   qs.forEach(q=>L.circleMarker(q.ll,{radius:4+q.m*3,color:'#fff',weight:1.5,fillColor:'#fff',fillOpacity:.12})
    .bindPopup(`<div class="lpop"><small>Землетрясение · USGS</small><b>Магнитуда ${q.m.toFixed(1)}</b><span>${DTF('ru-RU',{timeZone:'Asia/Jerusalem',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(q.t))} · глубина ${Math.round(q.d)} км</span></div>`,{maxWidth:240}).addTo(qLayer));
   ILNOW.qk=String(qs.length);ilNowPaint();const ql=$('#ilqlist');if(ql)ql.innerHTML=qs.length?qs.slice(0,6).map(q=>`<div class="ev"><span class="bd mcb" style="--c:#fff">M${q.m.toFixed(1)}</span><span><b>${DTF('ru-RU',{timeZone:'Asia/Jerusalem',day:'numeric',month:'long'}).format(new Date(q.t))}</b><small>глубина ${Math.round(q.d)} км · ${q.ll[0].toFixed(2)}, ${q.ll[1].toFixed(2)}</small></span></div>`).join(''):'<p class="more2">За 30 дней толчков сильнее M2 не было.</p>'});
  const qb=$('#ilq');if(qb)qb.onclick=()=>{qOn=!qOn;qb.classList.toggle('on',qOn);qOn?qLayer.addTo(m):qLayer.remove()};
  let lz=null;m.on('zoomend',()=>{const z=Math.round(m.getZoom());if(z!==lz){lz=z;ilDraw()}});
  ilPaint();ilDraw();requestAnimationFrame(()=>{if(ilMap!==m||!el.isConnected)return;m.invalidateSize(false);m.fitBounds(ILB.all,{animate:false})})})
  .catch(e=>{console.error('map',e);const el=$('#lmap');if(el)el.innerHTML='<p class="more2" style="padding:20px">Карта не загрузилась.</p>'})}
function ilDraw(){if(!ilMap)return;if(ilLayer)ilLayer.remove();ilLayer=L.layerGroup().addTo(ilMap);ilMk={};const seen={};
 const pop=p=>`${p.img?`<img src="${esc(sized(p.img,'t'))}" alt="" loading="lazy">`:''}<small style="color:${ilCol(p.cat)}">${esc(p.cat)}${p.when?' · '+esc(p.when):''}</small><b>${esc(p.title)}</b><span>${esc(p.place||p.city)}</span><a href="#${p.id}">Читать</a>`;
 const pins=ilPins(),evs=pins.filter(p=>p.start).sort((a,b)=>(mcNow(b)-mcNow(a))||new Date(a.start)-new Date(b.start)),groups=[];
 // events that would overlap on screen share one pin («+N»); the radius grows as the map zooms out, and the pins split again when zooming in
 const px=ll=>ilMap.project(ll,ilMap.getZoom());
 for(const p of evs){const q=px(p.geo),g=groups.find(g=>Math.abs(g.q.x-q.x)<78&&Math.abs(g.q.y-q.y)<30);if(g)g.ps.push(p);else groups.push({ll:p.geo,q,ps:[p]})}
 for(const g of groups){const p=g.ps[0],now=mcNow(p),[d,m]=mcDate(p,'Asia/Jerusalem'),more=g.ps.length-1;
  const html=`<span class="lpin${now?' now':''}" style="--c:${ilCol(p.cat)}">${now?'сейчас':`${d} ${m}`}${more?` <i>+${more}</i>`:''}</span>`;
  const mk=L.marker(g.ll,{icon:L.divIcon({className:'lic',html,iconSize:null}),title:g.ps.map(x=>x.title).join(' · '),zIndexOffset:now?600:500}).addTo(ilLayer);
  mk.bindPopup(`<div class="lpop${more?' lmany':''}">${g.ps.map((x,i)=>i?`<hr>${pop({...x,img:null})}`:pop(x)).join('')}</div>`,{maxWidth:260,minWidth:220,maxHeight:360});
  g.ps.forEach(x=>{ilMk[x.id]=mk})}
 for(const p of pins.filter(p=>!p.start)){const k=p.geo.join(),n=seen[k]=(seen[k]||0)+1,ll=[p.geo[0]+(n-1)*.004,p.geo[1]+(n-1)*.005];
  const mk=L.marker(ll,{icon:L.divIcon({className:'lic',html:`<span class="ldot" style="--c:${ilCol(p.cat)}"></span>`,iconSize:null}),title:p.title,zIndexOffset:400}).addTo(ilLayer);
  mk.bindPopup(`<div class="lpop">${pop(p)}</div>`,{maxWidth:260,minWidth:220});ilMk[p.id]=mk}}
setInterval(()=>{if(location.hash==='#il-map'){ILW.t=0;loadILW().then(ilPaint);if(ilMap){ilWarn(ilMap);ilRoads(ilMap)}}},6e5);

/* ---------- routing ----------
   Navigation memory: every page the reader opens goes on NAV with where they were on it (scroll, rubric, search).
   Going back (browser back or swipe) puts the previous page back exactly where it was left. */
const NAV=[];
/* «Назад» in an article leaves the news, however many stories were opened in a row: back to the feed / search exactly where it was */
let leaving=0;
function leavePost(){let i=NAV.length-1;while(i>=0&&/-\d+$/.test(NAV[i].h))i--;
 if(i>=0){leaving=1;history.go(i-(NAV.length-1))}else location.hash='#'+region}
/* the page may reload itself (new version, 10 min away): the way back and the scroll position survive it */
let bootY=0;
addEventListener('pagehide',()=>{try{const t=NAV[NAV.length-1];if(t)Object.assign(t,{y:scrollY,chip,query,dzf,shown});sessionStorage.nwNav=JSON.stringify({t:Date.now(),n:NAV})}catch(e){}});
try{const o=JSON.parse(sessionStorage.nwNav||'null');sessionStorage.removeItem('nwNav');if(o&&Date.now()-o.t<15e3&&o.n.length&&o.n[o.n.length-1].h===location.hash.slice(1)){const t=o.n[o.n.length-1];NAV.push(...o.n);bootY=t.y||0;if(t.chip)chip=t.chip;if(t.shown)shown=t.shown}}catch(e){}
function navStep(h){const top=NAV[NAV.length-1];
 if(top&&top.h===h)return null;                       // same page re-rendered (live update, city change)
 if(top)Object.assign(top,{y:scrollY,chip,query,dzf,shown});
 if(NAV.length>1&&NAV[NAV.length-2].h===h){leaving=0;NAV.pop();return NAV[NAV.length-1]}
 if(leaving){leaving=0;let i=NAV.length-1;while(i>=0&&NAV[i].h!==h)i--;if(i>=0){NAV.length=i+1;return NAV[i]}}
 NAV.push({h});return 'new'}
const HOME_META=['Glob — русскоязычные новости там, где вы живёте','Новости на русском для тех, кто живёт в Швейцарии, Великобритании, Монако и Израиле. Выберите страну на глобусе.'];
function parseHash(h){const m=h.match(/^(ch|uk|mc|il|ae|eho)(?:-(\d+|dvizh|map|search))?$/);if(!m)return null;
 const k=m[1],reg=k==='eho'?'ch':k,post=/^\d+$/.test(m[2]||'');
 return {k,reg,post,dz:m[2]==='dvizh'||(k==='eho'&&!post),map:m[2]==='map',search:m[2]==='search'}}
function route(){
 const h=location.hash.slice(1),st=navStep(h),back=st&&st!=='new'?st:null,same=st===null;
 closeMenus();
 if(back){if(back.chip!=null){chip=back.chip;query=back.query||'';$('#q').value=query}if(back.dzf)dzf=back.dzf;shown=back.shown||PAGE}
 const v=parseHash(h);
 if(!v){if(h==='globe'||!store.get()){show('picker');setMeta(HOME_META[0],HOME_META[1],BASE);if(!same)focusH1('#picker');return}
  NAV.pop();location.replace('#'+store.get());return}
 if(region!==v.reg){region=v.reg;sq='';if(!back&&!same){chip='Главная';query='';$('#q').value='';shown=PAGE}store.set(region);applyRegion()}
 show('feed');
 if(!same&&!back&&!v.post)shown=PAGE;
 paint(v);
 const y=back?back.y||0:same?scrollY:0;scrollTo(0,y);if(y)requestAnimationFrame(()=>scrollTo(0,y));
 /* the rubric row takes its place at once: during «back» it was still sliding away under the see-through header */
 if(innerWidth<760){const sb=$('#sub');sb.style.transition='none';sb.classList.toggle('up',y>160);requestAnimationFrame(()=>requestAnimationFrame(()=>{sb.style.transition=''}))}
 if(v.search&&sFocus)focusSearch();
 if(!same&&!v.search)focusH1(v.post?'#post':'#feed');
 if(!LOADED[region])loadRegion(region).then(()=>{if(region===v.reg&&location.hash.slice(1)===h){paint(v);if(bootY){scrollTo(0,bootY);bootY=0}fadeIn(v.post?$('#post'):$('#feed'));if(v.post)focusH1('#post')}}).catch(()=>{if(region!==v.reg||location.hash.slice(1)!==h)return;$('#post').hidden=true;$('#feed').hidden=false;$('#feed').innerHTML='<div class="empty" role="alert"><h1 tabindex="-1" class="vh">Не удалось загрузить новости</h1><p>Не удалось загрузить новости. Проверьте интернет и попробуйте ещё раз.</p><button class="btn" data-retry>Повторить</button></div>'});
 // the live maps' data only where it is shown: the feed's top band and the map (never on an article or Движ)
 if(!v.post&&!v.dz&&region==='ch')loadCH().then(()=>paintNow());
 if(!v.post&&!v.dz&&region==='uk')loadUK().then(()=>paintNow());
}
// focus moves for screen readers after the page has settled, so it never costs a frame of the transition
const focusH1=sel=>setTimeout(()=>{let c=document.querySelector(sel);if(!c||c.hidden)c=$('#post').hidden?$('#feed'):$('#post');const e=c&&c.querySelector('h1');
 if(e&&document.activeElement!==e){if(!e.hasAttribute('tabindex'))e.setAttribute('tabindex','-1');e.focus({preventScroll:true})}},420);
/* bottom bar on phones (David, 21.12.2026, after Blick / 20 Minuten): Новости (Назад in an article) · Движ · Карта · Поиск · Страны.
   It replaces the top tabs and the floating «Все страны» button there; on wide screens the top tabs stay. */
const BI={news:'<path d="M4 6h12v12H6a2 2 0 0 1-2-2zM16 9h4v7a2 2 0 0 1-2 2h-2M7 9h6M7 12h6M7 15h4"/>',back:'<path d="M15 5l-7 7 7 7"/>',dz:'<path d="M12 3l2.2 5.6L20 9l-4.5 3.7L17 19l-5-3.2L7 19l1.5-6.3L4 9l5.8-.4z"/>',
 map:'<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4zM9 4v13M15 6.5v13"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',share:'<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'};
function bnav(v,tabs){const el=$('#bnav');if(!el)return;const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${BI[k]}</svg>`;
 const it=(href,k,lab,on,extra='')=>`<a href="${href}" class="bn${on?' on':''}"${on?' aria-current="page"':''}${extra}>${ic(k)}<span>${tr(lab)}</span></a>`;
 el.classList.toggle('art',!!v.post);
 if(v.post){   // in an article the bar turns into two glass buttons, like Blick: back on the left, share on the right
  if(!el.querySelector('.bart'))el.innerHTML='';
  el.innerHTML=`<div class="bart"><button type="button" class="bg1" data-bn="back" aria-label="${tr('Назад')}">${ic('back')}</button><button type="button" class="bg2" data-bn="share">${ic('share')}<span>${tr('Поделиться')}</span></button></div>`;return}
 let h=it('#'+region,'news','Новости',tabs[0][2]);
 for(const [go,b,on] of tabs.slice(1))h+=it('#'+go,go.endsWith('dvizh')?'dz':'map',b==='Карта событий'?'Карта':b,on);
 h+=it('#'+region+'-search','search','Поиск',!!v.search,' data-bn="search"');
 h+=`<a href="#globe" class="bn" data-bn="globe"><img src="${LG('brand/glob-mark.webp')}" data-lg="brand/glob-mark.webp" alt="" width="24" height="24"><span>${tr('Страны')}</span></a>`;
 if(!el.querySelector('.bpill'))el.innerHTML='<span class="bpill" aria-hidden="true"></span><div class="bitems"></div>';
 el.querySelector('.bitems').innerHTML=h;requestAnimationFrame(()=>bpill(el.querySelector('.bn.on')))}
/* the liquid-glass drop under the active tab: it slides and stretches to the tab you tap, like iOS */
function bpill(a){const el=$('#bnav'),p=el&&el.querySelector('.bpill');if(!p)return;if(!a){p.style.opacity=0;return}
 const r=a.getBoundingClientRect(),b=el.getBoundingClientRect(),x=r.left-b.left,w=r.width,was=parseFloat(p.dataset.x||x);
 p.style.opacity=1;p.style.width=w+'px';p.style.transform=`translateX(${x}px)`;p.dataset.x=x;
 if(Math.abs(was-x)>4){p.classList.remove('drop');void p.offsetWidth;p.classList.add('drop')}}
/* iOS spends a tap on stopping a rolling page and sends no click: the bar answers to the touch itself, so it always works at once */
{const nb=$('#bnav');let b=null,x=0,y=0;
 nb.addEventListener('touchstart',e=>{const t=e.changedTouches[0];b=e.target.closest('a,button');x=t.clientX;y=t.clientY},{passive:true});
 nb.addEventListener('touchend',e=>{const t=e.changedTouches[0],a=b;b=null;if(!a||!a.isConnected||Math.hypot(t.clientX-x,t.clientY-y)>14)return;e.preventDefault();a.click()});
 nb.addEventListener('touchcancel',()=>{b=null})}
document.addEventListener('pointerdown',e=>{const a=e.target.closest('#bnav .bn');if(a&&a.dataset.bn!=='back')bpill(a)});
addEventListener('resize',()=>bpill(document.querySelector('#bnav .bn.on')));
document.addEventListener('click',e=>{const b=e.target.closest('#bnav [data-bn]');if(!b)return;const k=b.dataset.bn;
 if(k==='back'){e.preventDefault();leavePost()}
 if(k==='share'){e.preventDefault();const u=(document.querySelector('link[rel=canonical]')||{}).href||location.href,t=document.title;
  if(navigator.share)navigator.share({title:t,url:u}).catch(()=>{});else navigator.clipboard&&navigator.clipboard.writeText(u).then(()=>{const sp=b.querySelector('span');sp.textContent=tr('Ссылка скопирована');setTimeout(()=>sp.textContent=tr('Поделиться'),1800)})}
 if(k==='search'){e.preventDefault();openSearch()}});
/* draw the current view from the current state (route, data arrival, live updates) */
function paint(v){v=v||parseHash(location.hash.slice(1));if(!v)return;
 const r=R[region],tabs=[[region,'Новости',!v.dz&&!v.map&&!v.search&&!(v.post&&v.k==='eho')]];
 if(region==='ch')tabs.push(['ch-dvizh','Движ',v.dz||(v.post&&v.k==='eho')]);
 if(MAPS[region])tabs.push([region+'-map',region==='mc'?'Карта событий':'Карта',v.map]);
 $('#seg').hidden=tabs.length<2;
 $('#seg').innerHTML=tabs.map(([go,b,on])=>`<a href="#${go}" ${on?'aria-current="page" class="on"':''}>${b}</a>`).join('');
 bnav(v,tabs);
 const p=v.post&&(DATA[v.k]||[]).find(x=>x.id===location.hash.slice(1));
 $('#feed').hidden=!!p;$('#post').hidden=!p;$('#catw').hidden=!!p||v.map||v.search;document.documentElement.classList.toggle('onmap',!!v.map&&!p);document.documentElement.classList.toggle('dz',v.dz||v.k==='eho');
 applyTheme();glassBg();$('#themeBtn').hidden=!!v.map&&!p;   // map pages are always dark: no theme switch there
 if(p){renderPost(p,v.k);return}
 setMeta(v.dz?'Движ — ehoschweiz · Ne Alpy':v.map?`${MAPS[region].title} — ${r.name}`:r.title,r.desc,BASE);
 if(v.post&&LOADED[region]&&!archDone()){$('#feed').innerHTML=LDHTML;$('#feed').hidden=false;$('#post').hidden=true;loadArchive().then(()=>paint());return}
 if(v.post&&LOADED[region]){document.title=tr('Новость не найдена')+' — '+r.name;$('#feed').innerHTML=`<h1 tabindex="-1" class="vh">Новость не найдена</h1><p class="empty">Этой новости больше нет на сайте. <a href="#${region}">Все новости ${esc(r.in)}</a></p>`;return}
 if(v.map&&!LOADED[region]){$('#feed').innerHTML=LDHTML;return}
 const fk=[region,v.dz,v.search?'s'+sq:'',chip,query,dzf,shown,DV].join('|'),keep=!v.map&&LOADED[region]&&!$('#feed .loading,#feed .ld');
 if(keep&&!sFocus&&fk===FKEY&&$('#feed').children.length>1)return;
 if(v.search)renderSearch(v);else if(v.dz)renderDvizh();else if(v.map&&MAPS[region])renderMap();else renderFeed();
 FKEY=!v.map&&LOADED[region]?[region,v.dz,v.search?'s'+sq:'',chip,query,dzf,shown,DV].join('|'):'';
}
function paintNow(){const v=parseHash(location.hash.slice(1));if(v&&!v.post&&!v.dz&&!v.map&&LOADED[region]&&chip==='Главная'&&!query){const n=$('#feed .now');if(n){const t=document.createElement('div');t.innerHTML=mapStrip();const nn=t.querySelector('.now');if(nn){const ov=n.querySelector('.nmedia'),nv=nn.querySelector('.nmedia');if(ov&&nv)nv.replaceWith(ov);n.replaceWith(nn)}}}
 else if(v&&v.map&&(region==='ch'||region==='uk'))renderMap()}
let lastView=null;
function show(v){
 const from=lastView;lastView=v;
 $('#picker').classList.remove('flying');
 $('#picker').hidden=v!=='picker';$('#feedview').hidden=v!=='feed';
 if(from&&from!==v&&v==='feed'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const el=$('#feedview');el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter');setTimeout(()=>el.classList.remove('enter'),500)}
 if(v==='picker'){globe.start();document.documentElement.dataset.r='';document.documentElement.classList.remove('onmap','dz')}else globe.stop();
 applyTheme();
}

/* ---------- globe: flat, calm; dots for the countries, a label only for the one you point at ---------- */
Object.assign(R_,R);
/* the globe's libraries (d3, topojson, world-110m.json) load only when the globe page is shown: an article or a feed
   opened from a link never downloads them. Calls made before they arrive wait (start, peek, wake) or fall back (fly). */
const needD3=()=>window.__lib?Promise.all([__lib('d3.min.js'),__lib('topojson-client.min.js')]):Promise.resolve();
let G=null,gWant=false;const GQ=[];
const globe={};
['start','stop','hl','repaint','wake','zoom','peek','fly'].forEach(k=>globe[k]=(...a)=>{
 if(G)return G[k](...a);
 if(k==='start'){gWant=true;needD3().then(()=>{if(!G)G=makeGlobe();if(gWant){G.start();GQ.splice(0).forEach(([m,x])=>G[m](...x))}}).catch(()=>{});return}
 if(k==='stop'){gWant=false;GQ.length=0;return}
 if(k==='fly'){location.hash=a[0];return}
 if(k==='peek'||k==='wake'||k==='zoom')GQ.push([k,a])});
// the point under the Sun right now as a unit vector (low-precision solar formulas, a fraction of a degree off)
function SUNV(){const r=Math.PI/180,n=Date.now()/864e5-10957.5,L=(280.46+.9856474*n)%360,g=((357.528+.9856003*n)%360)*r,
    l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-4e-7*n)*r,dec=Math.asin(Math.sin(e)*Math.sin(l)),
    ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/r,lon=(((ra-(280.46061837+360.98564736629*n))%360)+540)%360-180;
    const a=lon*r;return [Math.cos(dec)*Math.cos(a),Math.cos(dec)*Math.sin(a),Math.sin(dec)]}
// glass feed (04.12.2026, David): a blurred Earth behind the feed, by day or by night as it is now in the open country
function glassBg(){const f=$('#fbg'),r=R[region];if(!f||!r||!r.coord)return;
 const S=SUNV(),d=Math.PI/180,[lo,la]=r.coord,n=[Math.cos(la*d)*Math.cos(lo*d),Math.cos(la*d)*Math.sin(lo*d),Math.sin(la*d)];
 f.dataset.t=n[0]*S[0]+n[1]*S[1]+n[2]*S[2]>-0.05?'day':'night'}
function makeGlobe(){
 const veil=$('#veil'),cv=$('#globe'),ctx=cv.getContext('2d'),tip=$('#tip'),slotEl=$('#gslot'),pk=$('#picker');
 let landM=null,soonM=null,active=[],W=0,H=0,dpr=1,countries=null,borders=null,hover=null,running=false,auto=true,t0=0,uz=1,raf=0,flying=false,fly0=null,nextF=[],spin=null,hl=null,dirty=true,lastSlot='';
 let cx=0,cy=0,R=100,labelA=1,C={},wasMv=false,sunT=0,beatT=0,detT=0;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const proj=d3.geoOrthographic().clipAngle(90),path=d3.geoPath(proj,ctx);
 const sphere={type:'Sphere'},grat=d3.geoGraticule().step([20,20])();
 // Real Earth (WebGL, since 04.12.2026): NASA Blue Marble on the day side, city lights (Black Marble) on the night side,
 // the day/night line from the real Sun right now. The 2D canvas on top keeps borders, our countries, dots and labels.
 // No WebGL or the pictures not loaded yet = the old flat drawing.
 const EG=(()=>{try{
  const c=document.createElement('canvas');c.id='globegl';c.setAttribute('aria-hidden','true');cv.before(c);
  const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
  if(!gl||!gl.getExtension('OES_standard_derivatives')){c.remove();return null}
  const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  const pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives:enable
precision highp float;uniform sampler2D D,N,DD,DN;uniform vec2 C,V;uniform float R,dpr,lam,phi,DO;uniform vec3 S;uniform vec4 DB;
void main(){vec2 q=gl_FragCoord.xy/dpr;float x=(q.x-C.x)/R,y=(C.y-(V.y-q.y))/R,r2=x*x+y*y;if(r2>1.)discard;
 float z=sqrt(1.-r2),cp=cos(phi),sp=sin(phi);
 float xw=z*cp+y*sp,zw=y*cp-z*sp,yw=x;           /* inverse of d3's rotate([lam,phi,0]) + orthographic */
 float lon=atan(yw,xw)-lam,lat=asin(clamp(zw,-1.,1.));
 vec3 n=vec3(cos(lat)*cos(lon),cos(lat)*sin(lon),sin(lat));
 float ua=fract(lon/6.2831853+.5),ub=fract(lon/6.2831853)-.5;float u=fwidth(ua)<=fwidth(ub)+1e-6?ua:ub;   /* no seam at 180° */
 vec2 uv=vec2(u,.5-lat/3.1415927);
 vec3 d=texture2D(D,uv).rgb,nl=texture2D(N,uv).rgb;
 /* close up: NASA GIBS tiles of the place on screen (500 m), faded in over the 4k picture */
 float lonw=lon-6.2831853*floor((lon+3.1415927)/6.2831853);
 vec2 du=vec2((lonw-DB.x)/(DB.z-DB.x),(DB.y-lat)/(DB.y-DB.w));
 if(DO>0.&&du.x>0.&&du.x<1.&&du.y>0.&&du.y<1.){float e=DO*smoothstep(0.,.04,min(min(du.x,1.-du.x),min(du.y,1.-du.y)));
  vec3 dd=texture2D(DD,du).rgb,dn=texture2D(DN,du).rgb;float bl=dot(dn,vec3(.3,.59,.11));
  d=mix(d,dd,e);nl=mix(nl,vec3(.195+.16*pow(clamp((bl-.1)/.55,0.,1.),.9)),e);}
 float s=dot(n,S),day=smoothstep(-.10,.10,s);
 float g=dot(d,vec3(.3,.59,.11));d=mix(vec3(g),d,.88)*(.42+.72*clamp(s+.15,0.,1.));
 float l=dot(nl,vec3(.3,.59,.11));float li=pow(clamp((l-.195)/.16,0.,1.),.8);
 vec3 night=texture2D(D,uv).rgb*.09+vec3(.014,.018,.034)+li*vec3(1.,.8,.52)*1.35;
 vec3 col=mix(night,d,day);
 col+=vec3(1.,.45,.18)*.10*exp(-pow(s/.07,2.));                                   /* warm dusk line */
 col+=vec3(.30,.52,1.)*pow(1.-z,2.6)*(.12+.55*day);                                /* air at the edge */
 col*=mix(.55,1.,pow(z,.3));
 float a=clamp((1.-sqrt(r2))*R*dpr*1.5,0.,1.);gl_FragColor=vec4(col*a,a);}`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const ap=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
  const U={};['D','N','DD','DN','DB','DO','C','V','R','dpr','lam','phi','S'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
  gl.uniform1i(U.D,0);gl.uniform1i(U.N,1);gl.uniform1i(U.DD,2);gl.uniform1i(U.DN,3);gl.uniform1f(U.DO,0);
  const tex=[gl.createTexture(),gl.createTexture(),gl.createTexture(),gl.createTexture()],got=[0,0];
  const load=(i,src)=>new Promise((ok,no)=>{const im=new Image();im.decoding='async';im.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    got[i]=1;dirty=true;ok()};im.onerror=no;im.src=src});
  const big=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),4096)>=4096;
  Promise.all([load(0,'img/earth/day-2k.webp'),load(1,'img/earth/night-2k.webp')])
   .then(()=>big&&new Promise(r=>(window.requestIdleCallback||setTimeout)(r,{timeout:2500})))
   .then(()=>big&&Promise.all([load(0,'img/earth/day-4k.webp'),load(1,'img/earth/night-4k.webp')])).catch(()=>{});
  // the point under the Sun right now (low-precision solar formulas, a fraction of a degree off)
  const sunNow=SUNV;
  let S=sunNow();
  /* sharp close-ups (06.12.2026, David: «when you zoom in it is blurry»): when the globe rests zoomed in, the visible area is
     cut from NASA GIBS (BlueMarble_ShadedRelief_Bathymetry by day: blue sea, relief, VIIRS_Black_Marble by night; public, CORS, 512 px tiles, 288°/2^level
     per tile, levels up to 7 ≈ 500 m), stitched into one 2048 px picture and blended in over the 4k Earth. */
  const GB='https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/',DET={key:'',on:0,to:0,b:[0,0,0,0],job:0};
  const cvD=document.createElement('canvas'),cvN=document.createElement('canvas');cvD.width=cvD.height=cvN.width=cvN.height=2048;
  const tile=u=>new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.decoding='async';im.onload=()=>ok(im);im.onerror=no;im.src=u});
  const up=(i,cv)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,cv);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
  function detail(){
   if(!(got[0]&&got[1])||uz<1.6||!navigator.onLine){DET.to=0;return}
   const lo=[],la=[];let dayV=0,nightV=0;const r0=Math.PI/180;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const x=W*i/10,y=H*j/10;if(Math.hypot(x-cx,y-cy)>=R*.995)continue;const p=proj.invert([x,y]);if(p){lo.push(p[0]);la.push(p[1]);
    const s=Math.cos(p[1]*r0)*Math.cos(p[0]*r0)*S[0]+Math.cos(p[1]*r0)*Math.sin(p[0]*r0)*S[1]+Math.sin(p[1]*r0)*S[2];if(s>-.12)dayV=1;if(s<.12)nightV=1}}
   if(lo.length<4){DET.to=0;return}
   let a=Math.min(...lo),b=Math.max(...lo);const c=Math.min(...la),d=Math.max(...la);if(b-a>180){DET.to=0;return}   // across the date line: skip
   const need=(b-a)/(Math.min(W,2*R)*dpr);let L=Math.max(3,Math.min(7,Math.ceil(Math.log2(288/(512*need)))));
   let td,x0,x1,y0,y1;for(;;){td=288/2**L;x0=Math.floor((a+180)/td);x1=Math.floor((b+180)/td);y0=Math.max(0,Math.floor((90-d)/td));y1=Math.floor((90-c)/td);if((x1-x0+1)*(y1-y0+1)<=24||L<=3)break;L--}
   const key=[L,x0,x1,y0,y1,dayV,nightV].join();if(key===DET.key){DET.to=1;return}
   const job=++DET.job,nx=x1-x0+1,ny=y1-y0+1,cw=2048/nx,ch=2048/ny,xD=cvD.getContext('2d'),xN=cvN.getContext('2d'),jobs=[];
   // only the side of the planet that is on screen: by day the night tiles are not needed, and the other way round
   xD.fillStyle='#08101e';xD.fillRect(0,0,2048,2048);xN.fillStyle='#000';xN.fillRect(0,0,2048,2048);
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=(x-x0)*cw,Y=(y-y0)*ch;
    if(dayV)jobs.push(tile(`${GB}BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/500m/${L}/${y}/${x}.jpeg`).then(im=>xD.drawImage(im,X,Y,cw,ch)));
    if(nightV)jobs.push(tile(`${GB}VIIRS_Black_Marble/default/2016-01-01/500m/${L}/${y}/${x}.png`).then(im=>xN.drawImage(im,X,Y,cw,ch)))}
   Promise.all(jobs).then(()=>{if(job!==DET.job)return;up(2,cvD);up(3,cvN);DET.key=key;
     const r=Math.PI/180;DET.b=[(-180+x0*td)*r,(90-y0*td)*r,(-180+(x1+1)*td)*r,(90-(y1+1)*td)*r];DET.on=0;DET.to=1;dirty=true}).catch(e=>console.warn('globe detail',e&&e.type||e))}
  return {get ready(){return got[0]&&got[1]},sun(){S=sunNow()},detail,
   fade(){const t=DET.to;if(DET.on===t)return false;DET.on=t>DET.on?Math.min(t,DET.on+.08):Math.max(t,DET.on-.15);return true},
   size(){c.width=W*dpr;c.height=H*dpr},
   draw(){gl.viewport(0,0,c.width,c.height);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.C,cx,cy);gl.uniform2f(U.V,W,H);gl.uniform1f(U.R,R);gl.uniform1f(U.dpr,dpr);
    gl.uniform1f(U.lam,rot[0]*Math.PI/180);gl.uniform1f(U.phi,rot[1]*Math.PI/180);gl.uniform3f(U.S,S[0],S[1],S[2]);gl.uniform4f(U.DB,DET.b[0],DET.b[1],DET.b[2],DET.b[3]);gl.uniform1f(U.DO,DET.on);
    // only the globe's own square is drawn
    const x0=Math.max(0,(cx-R-2)*dpr|0),y0=Math.max(0,((H-cy-R-2)*dpr)|0),w=Math.ceil((2*R+4)*dpr),h=w;
    gl.enable(gl.SCISSOR_TEST);gl.scissor(x0,y0,Math.min(w,c.width-x0),Math.min(h,c.height-y0));
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},
   clear(){gl.clearColor(0,0,0,0);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT)}};
 }catch(e){console.warn('globe webgl',e);const c=document.getElementById('globegl');if(c)c.remove();return null}})();
   // a 20° grid: half the lines of geoGraticule10, same calm look
 let rot=[-4,-40,0];
 const ease=d3.easeCubicInOut,cl=x=>Math.max(0,Math.min(1,x));
 const ACC={dark:{ch:'#ff4d55',uk:'#7c9dff',mc:'#e3b75a',il:'#7cc0f2',ae:'#3fcf8e'},light:{ch:'#c8102e',uk:'#1f4fd1',mc:'#8a6110',il:'#1765a8',ae:'#0a7a46'}};
 function colors(){const lt=document.documentElement.classList.contains('lt');
  C=lt?{bg:'#F6F4EF',land:'#dcd6ca',soon:'#cbc4b6',hover:'#bdb5a5',border:'#F6F4EF',grat:'rgba(20,20,20,.07)',rim:'rgba(20,20,20,.28)',ink:'#141414',inv:'#F6F4EF',mute:'#8c877d',acc:ACC.light}
     :{bg:'#0B0B0C',land:'#2b2b2f',soon:'#3a3a40',hover:'#4a4a52',border:'#0B0B0C',grat:'rgba(255,255,255,.06)',rim:'rgba(255,255,255,.22)',ink:'#F2F1ED',inv:'#0B0B0C',mute:'#8f8f96',acc:ACC.dark};dirty=true}
 function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(EG)EG.size();dirty=true}
 function slot(){const b=slotEl.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2,b.width/2*0.96]}
 const vis=c=>d3.geoDistance(c,[-rot[0],-rot[1]])<1.45;
 function label(x,y,txt,strong){ctx.font=`600 13px Onest,system-ui,sans-serif`;const tw=ctx.measureText(txt).width;
  let lx=x+12,ly=y-12;if(lx+tw+14>W-6)lx=x-12-tw-12;
  ctx.fillStyle=strong?C.ink:C.mute;ctx.fillRect(lx-7,ly-15,tw+14,24);ctx.fillStyle=C.inv;ctx.fillText(txt,lx,ly+2)}
 function draw(){
  proj.precision(.7).scale(R).translate([cx,cy]).rotate(rot).clipExtent([[-2,-2],[W+2,H+2]]);
  ctx.clearRect(0,0,W,H);
  const real=EG&&EG.ready,A=real?ACC.dark:C.acc;
  if(real){EG.draw();
   // a thin halo of air around the planet
   const g=ctx.createRadialGradient(cx,cy,R*.985,cx,cy,R*1.09);g.addColorStop(0,'rgba(110,160,255,.38)');g.addColorStop(.35,'rgba(90,140,255,.14)');g.addColorStop(1,'rgba(90,140,255,0)');
   const TAU=Math.PI*2;ctx.beginPath();ctx.arc(cx,cy,R*1.09,0,TAU);ctx.moveTo(cx+R*.985,cy);ctx.arc(cx,cy,R*.985,0,TAU);ctx.fillStyle=g;ctx.fill('evenodd')}
  else{if(EG)EG.clear();
   ctx.beginPath();path(sphere);ctx.fillStyle=C.bg;ctx.fill();
   ctx.beginPath();path(grat);ctx.strokeStyle=C.grat;ctx.lineWidth=1;ctx.stroke()}
  if(countries){
   if(real){
    // the real Earth (04.12.2026, David): the 1:110m shapes do not match the photo's coastlines, so no country is filled or outlined;
    // our countries are only the beacons below, and the borders stay faint
    ctx.beginPath();path(borders);ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=.6;ctx.stroke();
   }else{
    ctx.beginPath();path(landM);ctx.fillStyle=C.land;ctx.fill();
    ctx.beginPath();path(soonM);ctx.fillStyle=C.soon;ctx.fill();
    for(const f of nextF){ctx.beginPath();path(f);ctx.fillStyle=(hover===f||hl===f.next.id)?C.hover:C.soon;ctx.fill()}
    if(hover&&!hover.reg&&!hover.next&&hover.geometry){ctx.beginPath();path(hover);ctx.fillStyle=C.hover;ctx.fill()}
    ctx.beginPath();path(borders);ctx.strokeStyle=C.border;ctx.lineWidth=.6;ctx.stroke();
    for(const f of active){ctx.beginPath();path(f);ctx.fillStyle=C.acc[f.reg]||C.ink;ctx.globalAlpha=(hover&&hover.reg===f.reg)||hl===f.reg?1:.85;ctx.fill();ctx.globalAlpha=1}
   }
   if(labelA>0.01){ctx.save();ctx.globalAlpha=labelA;
    const ring=real?'rgba(255,255,255,.7)':C.mute,edge=real?'#0B0B0C':C.bg;
    for(const n of Object.values(NEXT)){if(!vis(n.coord))continue;const [x,y]=proj(n.coord);ctx.beginPath();ctx.arc(x,y,real?3.5:4,0,7);ctx.strokeStyle=ring;ctx.lineWidth=real?1.2:1.5;ctx.stroke()}
    const now=performance.now();
    for(const k of Object.keys(R_)){if(!vis(R_[k].coord))continue;const [x,y]=proj(R_[k].coord),on=hl===k||(hover&&hover.reg===k),a=A[k]||C.ink;
     if(real){
      // a beacon: soft halo, a ring that spreads every 2.4 s, a white core in the country colour
      const g=ctx.createRadialGradient(x,y,0,x,y,on?22:16);g.addColorStop(0,a);g.addColorStop(.35,a+'99');g.addColorStop(1,a+'00');
      ctx.fillStyle=g;ctx.globalAlpha=labelA*(on?.9:.7);ctx.beginPath();ctx.arc(x,y,on?22:16,0,7);ctx.fill();
      if(!RM){const ph=((now/2400)+(k.charCodeAt(0)%7)/7)%1;ctx.globalAlpha=labelA*(1-ph)*.8;ctx.strokeStyle=a;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,5+ph*20,0,7);ctx.stroke()}
      ctx.globalAlpha=labelA;ctx.beginPath();ctx.arc(x,y,on?5:3.8,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=on?2.2:1.8;ctx.strokeStyle=a;ctx.stroke();
     }else{ctx.beginPath();ctx.arc(x,y,on?7:5,0,7);ctx.fillStyle=a;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=edge;ctx.stroke()}}
    ctx.globalAlpha=labelA;
    const lab=hl||(hover&&(hover.reg||hover.next&&hover.next.id));
    if(lab){const o=R_[lab]||NEXT[lab];if(o&&vis(o.coord)){const [x,y]=proj(o.coord);label(x,y,tr(R_[lab]?`${o.label} · ${o.name}`:`${o.label} · скоро`),!!R_[lab])}}
    ctx.restore()}
  }
  if(!real){ctx.beginPath();path(sphere);ctx.strokeStyle=C.rim;ctx.lineWidth=1;ctx.stroke()}
 }
 function loop(t){
  if(!running)return;
  if(flying&&fly0){
   // the one signature motion: the globe turns to the country and leans in, then the feed fades in
   const p=cl((t-fly0.t0)/fly0.d),e=ease(p);
   rot=fly0.ir(e);R=fly0.R0*(1+(fly0.Z-1)*ease(cl(p/0.95)));cx=fly0.cx0;cy=fly0.cy0;
   labelA=1-cl(p/0.25);draw();
   veil.style.opacity=ease(cl((p-0.62)/0.38)).toFixed(3);
   if(p>=1&&!fly0.done){fly0.done=true;fly0.go()}
   raf=requestAnimationFrame(loop);return}
  if(spin){const p=cl((t-spin.t0)/spin.d);rot=spin.ir(ease(p));dirty=true;if(p>=1){const s=spin;spin=null;s.done()}}
  else if(auto){if(!t0)t0=t;const p=cl((t-t0)/3000);rot[0]=-4+12*d3.easeCubicOut(p);dirty=true;if(p>=1)auto=false}   // turns for at most 3 s, then rests
  if(EG&&t-sunT>60000){sunT=t;EG.sun();dirty=true}
  if(EG&&EG.ready&&!RM&&t-beatT>33){beatT=t;dirty=true}   // the beacons' rings   // the day/night line follows the real Sun
  if(uzT!=null){uz+=(uzT-uz)*0.22;dirty=true;if(Math.abs(uzT-uz)<0.01){uz=uzT;uzT=null}}
  const [sx,sy,sr]=slot(),key=sx+','+sy+','+sr+','+uz;if(key!==lastSlot){lastSlot=key;dirty=true}
  cx=sx;cy=sy;R=sr*uz;labelA=1;
  const mv=!!(down||pinch||tpin||spin||uzT!=null||auto);if(wasMv&&!mv){dirty=true;detT=t}wasMv=mv;   // one sharp redraw once the globe stops
  if(EG){if(mv)detT=0;else if(detT&&t-detT>250){detT=0;EG.detail()}if(EG.fade())dirty=true}   // sharp NASA tiles for the close-up
  if(dirty){dirty=false;draw()}
  raf=requestAnimationFrame(loop);
 }
 function inSphere(e){return Math.hypot(e.clientX-cx,e.clientY-cy)<R}
 function at(e){if(!countries||!inSphere(e))return null;const p=proj.invert([e.clientX,e.clientY]);if(!p)return null;
  // the nearest dot wins (Switzerland, Monaco, France and Germany sit a few pixels apart on a phone)
  let best=null,bd=1e9;
  for(const k of Object.keys(R_)){const c=R_[k].coord;if(!vis(c))continue;const [x,y]=proj(c),d=Math.hypot(e.clientX-x,e.clientY-y);if(d<16&&d<bd){bd=d;best=['r',k]}}
  for(const n of Object.values(NEXT)){const c=n.coord;if(!vis(c))continue;const [x,y]=proj(c),d=Math.hypot(e.clientX-x,e.clientY-y);if(d<14&&d<bd){bd=d;best=['n',n]}}
  if(best&&best[0]==='r'){const k=best[1];return countries.features.find(f=>f.reg===k)||R_[k].pseudo||(R_[k].pseudo={reg:k,properties:{}})}
  if(best){const n=best[1];return nextF.find(f=>f.next===n)||n.pseudo||(n.pseudo={next:n,properties:{}})}
  return countries.features.find(f=>d3.geoContains(f,p))||null}
 const soon=$('#soon');
 let soonFrom=null;   // focus goes into the «скоро» card and back to what opened it
 const hideSoon=()=>{const was=soon.classList.contains('on');soon.classList.remove('on');soon.innerHTML='';if(was&&soonFrom&&soonFrom.isConnected&&soon.contains(document.activeElement)===false&&(document.activeElement===document.body||!document.activeElement))soonFrom.focus({preventScroll:true});soonFrom=null};
 const openSoon=n=>{tip.style.opacity=0;
  // the logo first, then the camera flies into it and the country clip plays (video/<id>.mp4); no clip = the logo stays
  soon.innerHTML=`<button type="button" class="x" aria-label="Закрыть">×</button><div class="sm"><video muted loop playsinline preload="auto" poster="video/${n.id}.jpg" src="video/${n.id}.mp4"></video><img class="lg" src="logo-${n.id}.png" alt="${esc(n.name)}"></div><div class="sx"><span class="kick">Скоро</span><h2>${esc(n.name)}</h2><p class="sl">${esc(n.label)}</p><p>${esc(n.desc)}</p></div>`;
  const sm=soon.querySelector('.sm'),v=sm.querySelector('video');
  v.onerror=()=>sm.classList.add('nov');
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  clearTimeout(soon._t);soon._t=setTimeout(()=>{if(sm.classList.contains('nov'))return;
   const go=()=>{sm.classList.add('fly');if(!red)v.play().catch(()=>{})};
   v.readyState>=2?go():v.addEventListener('loadeddata',go,{once:true})},red?0:1300);
  soon.querySelector('.x').onclick=e=>{e.stopPropagation();hideSoon()};soon.classList.add('on');
  soonFrom=document.activeElement&&document.activeElement!==document.body?document.activeElement:null;if(soonFrom&&soonFrom.closest('.crow'))soon.querySelector('.x').focus({preventScroll:true})};
 const tipFor=f=>tr(f.next?`${f.next.label} · скоро`:R_[f.reg]?`${R_[f.reg].label} · открыть ленту`:`${esc(LANG==='ru'?(f.properties.ru||f.properties.name||''):(f.properties.name||''))}${f.soon?' · скоро':''}`);
 const showTip=(f,x,y)=>{if(f.reg||f.next){tip.style.opacity=0;return}tip.innerHTML=tipFor(f);const tw=tip.offsetWidth;x=Math.max(tw/2+8,Math.min(innerWidth-tw/2-8,x));tip.style.left=x+'px';tip.style.top=y+'px';tip.style.opacity=1};
 const syncList=()=>{const k=hl||(hover&&(hover.reg||hover.next&&hover.next.id));document.querySelectorAll('.crow').forEach(c=>c.classList.toggle('hl',(c.dataset.r||c.dataset.next)===k))};
 function fly(f){
  if(flying)return;
  tip.style.opacity=0;hover=f;auto=false;
  const go=()=>{location.hash=f.reg};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!countries){go();return}
  const c=R_[f.reg].coord;
  flying=true;pk.classList.add('flying');veil.style.background=C.bg;
  fly0={t0:performance.now(),d:900,ir:d3.interpolate(rot.slice(),[-c[0],-c[1],0]),R0:R,cx0:cx,cy0:cy,Z:f.reg==='ch'?2.4:f.reg==='mc'?3.4:f.reg==='il'?3.0:f.reg==='ae'?3.0:2.0,go,done:false};
 }
 let down=null,moved=false,pinch=null,uzT=null,lastTap=0,tpin=null;const tps=new Map();
 const mid=()=>{const [a,b]=[...tps.values()];return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]};
 const T_=slotEl;   // the canvas lets touches through; the globe's own square takes them, so swiping beside it scrolls the page
 T_.addEventListener('pointerdown',e=>{if(flying||tpin)return;if(!tps.size&&!inSphere(e))return;
  tps.set(e.pointerId,[e.clientX,e.clientY]);try{T_.setPointerCapture(e.pointerId)}catch(_){}
  auto=false;tip.style.opacity=0;T_.classList.add('drag');
  if(tps.size===1){down=[e.clientX,e.clientY,rot[0],rot[1]];moved=false}
  else if(tps.size===2){const [mx,my,d]=mid();pinch={d,uz0:uz,mx,my,r0:rot.slice()};down=null;moved=true}});
 T_.addEventListener('pointermove',e=>{
  if(flying||tpin)return;
  if(e.pointerType==='touch'&&down&&!tps.size)tps.set(e.pointerId,[e.clientX,e.clientY]);
  if(tps.has(e.pointerId))tps.set(e.pointerId,[e.clientX,e.clientY]);
  if(pinch&&tps.size>=2){const [mx,my,d]=mid(),k=75/R;uz=Math.max(1,Math.min(10,pinch.uz0*d/pinch.d));
   rot=[pinch.r0[0]+(mx-pinch.mx)*k,Math.max(-80,Math.min(80,pinch.r0[1]-(my-pinch.my)*k)),0];dirty=true;return}
  if(down){const dx=e.clientX-down[0],dy=e.clientY-down[1];if(Math.abs(dx)+Math.abs(dy)>4){moved=true;hideSoon()}
   const k=75/R;rot=[down[2]+dx*k,Math.max(-80,Math.min(80,down[3]-dy*k)),0];dirty=true;tip.style.opacity=0;return}
  if(e.pointerType==='touch')return;
  const f=at(e);if(f!==hover){hover=f;dirty=true;syncList()}
  T_.className=f&&R_[f.reg]?'ptr':inSphere(e)?'grab':'';
  if(f)showTip(f,e.clientX,e.clientY);else tip.style.opacity=0;
 });
 const lift=e=>{if(!tps.has(e.pointerId))return;tps.delete(e.pointerId);
  if(tps.size<2)pinch=null;
  if(tps.size===1){const [p]=[...tps.values()];down=[p[0],p[1],rot[0],rot[1]];moved=true;return}
  T_.classList.remove('drag');const was=down;down=null;
  if(e.type==='pointerup'&&was&&!moved){const f=at(e);if(f&&R_[f.reg]){fly(f)}else if(f&&f.next){api.peek(f.next.id)}else{hideSoon();
    hover=f;dirty=true;if(f)showTip(f,e.clientX,e.clientY);else tip.style.opacity=0;
    const now=e.timeStamp;if(now-lastTap<320){uzT=uz>1.3?1:2.5;lastTap=0}else lastTap=now}}moved=false};
 T_.addEventListener('pointerup',lift);T_.addEventListener('pointercancel',lift);
 // two-finger pinch from the phone's own touch events (iPhone Safari and Android Chrome)
 const tmid=t=>{const a=t[0],b=t[1];return [(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1]};
 T_.addEventListener('touchstart',e=>{if(flying)return;
  if(e.touches.length===1&&inSphere(e.touches[0])&&e.cancelable)e.preventDefault();   // a finger on the planet turns it; beside the planet the page scrolls
  if(e.touches.length>=2){e.preventDefault();const [mx,my,d]=tmid(e.touches);tpin={d,uz0:uz,mx,my,r0:rot.slice()};
   down=null;pinch=null;tps.clear();moved=true;auto=false;uzT=null;tip.style.opacity=0;hideSoon()}},{passive:false});
 T_.addEventListener('touchmove',e=>{if(!tpin){if(down&&e.cancelable)e.preventDefault();return}e.preventDefault();if(e.touches.length<2)return;
  const [mx,my,d]=tmid(e.touches),k=75/R;uz=Math.max(1,Math.min(10,tpin.uz0*d/tpin.d));
  rot=[tpin.r0[0]+(mx-tpin.mx)*k,Math.max(-80,Math.min(80,tpin.r0[1]-(my-tpin.my)*k)),0];dirty=true},{passive:false});
 const tend=e=>{if(!tpin)return;if(e.touches.length<2){tpin=null;tps.clear();
  if(e.touches.length===1){const t=e.touches[0];down=[t.clientX,t.clientY,rot[0],rot[1]];moved=true}else{down=null;T_.classList.remove('drag')}}};
 T_.addEventListener('touchend',tend);T_.addEventListener('touchcancel',tend);
 ['gesturestart','gesturechange','gestureend'].forEach(t=>T_.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 T_.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;hover=null;dirty=true;tip.style.opacity=0;syncList()});
 // the mouse wheel scrolls the page; zoom only with Ctrl/⌘ + wheel (or pinch, or the +/− buttons)
 T_.addEventListener('wheel',e=>{if(flying||!(e.ctrlKey||e.metaKey)||!inSphere(e))return;e.preventDefault();auto=false;uz=Math.max(1,Math.min(10,uz*(e.deltaY<0?1.08:.93)));dirty=true;detT=performance.now()},{passive:false});
 addEventListener('resize',()=>{if(running)size()});
 colors();
 fetch('world-110m.json').then(r=>r.json()).then(w=>{
  const o=w.objects.countries,gs=o.geometries;
  countries=topojson.feature(w,o);
  // keep only the European part of a "next" country (France: drop French Guiana and other overseas parts)
  nextF=Object.values(NEXT).map(n=>{const f=countries.features.find(f=>f.id===n.iso);if(!f)return null;f.next=n;
    if(f.geometry.type==='MultiPolygon')f.geometry={type:'MultiPolygon',coordinates:f.geometry.coordinates.filter(pl=>d3.geoDistance(d3.geoCentroid({type:'Polygon',coordinates:pl}),n.coord)<.2)};
    return f}).filter(Boolean);
  const ISO={};for(const k in R_)if(R_[k].iso)ISO[R_[k].iso]=k;   // live countries: iso → region key (inside the globe R is the radius, so R_)
  for(const f of countries.features){f.reg=ISO[f.id]||null;f.soon=SOON[f.id]||null}
  landM=topojson.merge(w,gs.filter(g=>!SOON[g.id]&&!ISO[g.id]));
  soonM=topojson.merge(w,gs.filter(g=>SOON[g.id]&&!NEXT[Object.keys(NEXT).find(k=>NEXT[k].iso===g.id)]));
  borders=topojson.mesh(w,o,(a,b)=>a!==b);
  active=countries.features.filter(f=>f.reg);dirty=true;
 }).catch(()=>{});
 const api={start(){if(running)return;running=true;hideSoon();uzT=null;veil.style.opacity='';size();colors();flying=false;fly0=null;hover=null;hl=null;uz=1;auto=false;t0=0;raf=requestAnimationFrame(loop)},
        stop(){running=false;cancelAnimationFrame(raf);flying=false;fly0=null},
        repaint(){colors()},
        wake(){auto=true;t0=0;dirty=true},   // a short turn of the globe, used when the welcome screen hands over
        zoom(d){auto=false;uzT=Math.max(1,Math.min(10,(uzT||uz)*(d>0?1.4:1/1.4)))},
        hl(k){hl=k;dirty=true;syncList()},
        peek(k){const n=NEXT[k];if(!n||!countries)return;auto=false;uzT=n.zoom||2.5;hideSoon();hover=null;hl=k;tip.style.opacity=0;syncList();
          spin={t0:performance.now(),d:matchMedia('(prefers-reduced-motion: reduce)').matches?1:800,ir:d3.interpolate(rot.slice(),[-n.coord[0],-n.coord[1],0]),done(){openSoon(n)}}},
        fly(k){hideSoon();const f=countries&&countries.features.find(x=>x.reg===k)||(R_[k]&&(R_[k].pseudo||(R_[k].pseudo={reg:k,properties:{}})));if(f)fly(f);else location.hash=k}};
 return api;
}
window.nwGlobe=globe;
/* welcome screen exit: the round logo flies into the real globe, the page shows through */
{const IN=$('#intro');if(IN&&!IN.hidden){let done=false;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const end=()=>{if(done)return;done=true;IN.classList.add('out');const orb=IN.querySelector('.iorb'),slotB=$('#gslot').getBoundingClientRect(),onGlobe=!$('#picker').hidden&&slotB.width>0;
  if(onGlobe&&!reduce){const b=orb.getBoundingClientRect(),s=(slotB.width*0.96)/b.width;
   orb.style.transform=`translate(${slotB.left+slotB.width/2-(b.left+b.width/2)}px,${slotB.top+slotB.height/2-(b.top+b.height/2)}px) scale(${s})`;orb.style.opacity='0';
   globe.wake();setTimeout(()=>{IN.hidden=true},760)}
  else{IN.classList.add('gone');setTimeout(()=>{IN.hidden=true},320)}};
 IN.addEventListener('click',end);
 const t0=window.__introT0||performance.now();setTimeout(end,Math.max(300,2600-(performance.now()-t0)))}}   // 2.6 s (was 3.2): every line is on screen from 1.65 s

/* ---------- country list beside the globe (linked with the dots) ---------- */
/* alphabetical, but the reader's last country comes first */
const lastR=store.get();
$('#choices').innerHTML=abc(Object.values(R)).map(x=>x.id).sort((a,b)=>(b===lastR)-(a===lastR)).map(k=>`<li><a class="crow" href="#${k}" data-r="${k}"><img src="${LG(R[k].logo)}" data-lg="${R[k].logo}" alt="" width="56" height="42" loading="lazy" decoding="async"><span class="cn"><b>${esc(R[k].label)}</b><span>${esc(R[k].name)} — ${esc(R[k].tag.replace(/^Новости /,'новости '))}</span></span></a></li>`).join('')+
 abc(Object.values(NEXT)).map(n=>`<li><button type="button" class="crow next" data-next="${n.id}"><img src="${LG(n.logo)}" data-lg="${n.logo}" alt="" width="56" height="42" loading="lazy" decoding="async"><span class="cn"><b>${esc(n.label)}</b><span>${esc(n.name)} — ${esc(n.tag.replace(/^Новости /,'новости '))}</span></span><span class="soonl">скоро</span></button></li>`).join('');
document.querySelectorAll('.crow').forEach(c=>{const k=c.dataset.r||c.dataset.next;
 ['mouseenter','focus'].forEach(t=>c.addEventListener(t,()=>globe.hl(k)));['mouseleave','blur'].forEach(t=>c.addEventListener(t,()=>globe.hl(null)))});

/* ---------- header: country menu, search, theme, rubric scroller, hide-on-scroll on phones ---------- */
function closeMenus(){const lm=$('#lmenu');if(lm)lm.hidden=true;const m=$('#cmenu');if(m&&!m.hidden){const inside=m.contains(document.activeElement);m.hidden=true;$('#regionBtn').setAttribute('aria-expanded','false');if(inside)$('#regionBtn').focus({preventScroll:true})}document.querySelector('.chmenu')?.remove()}
$('#cmenu').addEventListener('focusout',e=>{const m=$('#cmenu');if(!m.hidden&&e.relatedTarget&&!m.contains(e.relatedTarget)&&e.relatedTarget!==$('#regionBtn')){m.hidden=true;$('#regionBtn').setAttribute('aria-expanded','false')}});
function openCMenu(){const m=$('#cmenu');
 m.innerHTML=`<ul>${abc(Object.values(R)).map(r=>`<li><a href="#${r.id}" ${r.id===region?'aria-current="true"':''}>${flag(r.id)}<span>${esc(r.label)}</span></a></li>`).join('')}<li class="sep"><a href="#globe">Все страны на глобусе</a></li></ul>`;
 m.hidden=false;$('#regionBtn').setAttribute('aria-expanded','true');m.querySelector('a')?.focus()}
$('#regionBtn').onclick=e=>{e.stopPropagation();$('#cmenu').hidden?openCMenu():closeMenus()};
$('#searchBtn').onclick=()=>openSearch();
$('#q').addEventListener('input',e=>{query=e.target.value.trim();shown=PAGE;paint()});
$('#cmore').onclick=()=>{const n=$('#chips');n.scrollBy({left:n.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
$('#chips').addEventListener('scroll',catMore,{passive:true});addEventListener('resize',catMore);
/* bottom-left button (David, 09.12.2026): hidden while the reader scrolls, it rolls in once scrolling stops.
   In a feed: «Все страны» → the globe. In an article: «Назад» → back to the feed exactly where the reader left it
   (history.back, so NAV restores the rubric and scroll; opened straight from a link: the country's feed). Not on map pages. */
{const tg=$('#toGlobe'),im=tg.querySelector('img'),lab=$('#tgt');let t=0;im.src=LG(im.dataset.lg);
 const inPost=()=>!$('#post').hidden;
 const off=()=>{tg.classList.remove('on');tg.tabIndex=-1};
 const idle=()=>{const h=document.documentElement,post=inPost();
  if($('#feedview').hidden||h.classList.contains('onmap')||scrollY<(post?80:240))return off();
  tg.classList.toggle('back',post);const L=tr(post?'Назад':'Все страны');if(lab.textContent!==L)lab.textContent=L;
  tg.setAttribute('aria-label',tr(post?'Назад к ленте':'Все страны на глобусе'));
  tg.classList.add('on');tg.tabIndex=0};
 /* in an article (David, 21.12.2026: popping up whenever reading paused was distracting) the small round «Назад»
    shows only when the reader scrolls back up a little (a sign they want to leave) or reaches the end; scrolling down hides it */
 let ly=scrollY,up=0;
 addEventListener('scroll',()=>{const y=scrollY,dy=y-ly;ly=y;
  if(inPost()&&!$('#feedview').hidden){clearTimeout(t);
   if(dy>0){up=0;off();return}
   up-=dy;const end=y+innerHeight>document.documentElement.scrollHeight-260;
   if((up>36||end)&&y>=80)idle();return}
  off();clearTimeout(t);t=setTimeout(idle,420)},{passive:true});
 addEventListener('scroll',()=>{if(!inPost())return;const y=scrollY;if(y+innerHeight>document.documentElement.scrollHeight-260&&y>=80){clearTimeout(t);t=setTimeout(idle,300)}},{passive:true});
 addEventListener('hashchange',()=>{off();clearTimeout(t)});
 tg.addEventListener('click',()=>{off();if(!tg.classList.contains('back')){location.hash='#globe';return}
  leavePost()})}
{let lastY=0;addEventListener('scroll',()=>{if($('#feedview').hidden)return;const y=scrollY,sub=$('#sub');
  if(innerWidth<760&&y>160&&y>lastY+6)sub.classList.add('up');else if(y<lastY-6||y<160)sub.classList.remove('up');lastY=y},{passive:true})}


/* ---------- language: header button + menu, and the row on the globe page ---------- */
{const L=window.NWI18N;if(L){const cur=L.lang,names=L.LANGS;
 $('#langBtn').textContent=cur.toUpperCase();
 $('#langs').innerHTML=Object.keys(names).map(k=>`<a href="#" data-lang="${k}" lang="${k}" ${k===cur?'aria-current="true"':''}>${k.toUpperCase()}</a>`).join('');
 $('#lmenu').innerHTML=`<ul>${Object.entries(names).map(([k,n])=>`<li><a href="#" data-lang="${k}" lang="${k}" ${k===cur?'aria-current="true"':''}>${n}</a></li>`).join('')}</ul>`;
 $('#langBtn').onclick=e=>{e.stopPropagation();const m=$('#lmenu'),open=m.hidden;closeMenus();m.hidden=!open;$('#langBtn').setAttribute('aria-expanded',String(open))};
 document.addEventListener('click',e=>{const a=e.target.closest('[data-lang]');if(a){e.preventDefault();if(a.dataset.lang!==cur)L.set(a.dataset.lang);return}
  if(!e.target.closest('#lmenu,#langBtn'))$('#lmenu').hidden=true})}}

/* ---------- light / dark: follows the phone, the header button overrides (nwTheme = light|dark) ---------- */
const THEME_MQ=matchMedia('(prefers-color-scheme: light)');
function themeLight(){let t=null;try{t=localStorage.getItem('nwTheme')}catch(e){}return t?t==='light':THEME_MQ.matches}
const ICON={moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>'};
function applyTheme(){const lt=themeLight(),was=document.documentElement.classList.contains('lt');document.documentElement.classList.toggle('lt',lt);
 document.querySelector('meta[name=theme-color]').content=lt?'#F6F4EF':'#0B0B0C';
 const b=$('#themeBtn');b.innerHTML=lt?ICON.moon:ICON.sun;b.setAttribute('aria-label',lt?'Тёмная тема':'Светлая тема');
 document.querySelectorAll('img[data-lg]').forEach(i=>{const p=LG(i.dataset.lg);if(i.getAttribute('src')!==p)i.src=p});
 if(was!==lt)globe.repaint()}
$('#themeBtn').onclick=()=>{try{localStorage.setItem('nwTheme',themeLight()?'dark':'light')}catch(e){}applyTheme()};
THEME_MQ.addEventListener?.('change',applyTheme);

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{
 if(e.target.closest('a.skip')){e.preventDefault();const m=!$('#feedview').hidden?($('#post').hidden?$('#feed'):$('#post')):$('#picker');const t=m.querySelector('h1')||m;if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus();t.scrollIntoView({block:'start'});return}
 if(!e.target.closest('#cmenu,#regionBtn')&&!$('#cmenu').hidden)closeMenus();
 if(e.target.closest('[data-city]')){e.stopPropagation();chCityMenu(e.target.closest('[data-city]'));return}
 {const cs=e.target.closest('[data-cset]'),cf=e.target.closest('[data-cfound]'),mn=e.target.closest('.chmenu');
  if(cs&&mn){const i=+cs.dataset.cset;heroSet(mn.dataset.r,i<0?null:HERO[mn.dataset.r].list[i]);return}
  if(cf&&mn){const f=heroFound[+cf.dataset.cfound];if(f)heroSet(mn.dataset.r,f.slice(0,3));return}
  if(e.target.closest('[data-cgeo]')){chGeo();return}if(mn)return}
 if(e.target.closest('[data-retry]')){$('#feed').innerHTML=LDHTML;route();return}
 const gz=e.target.closest('[data-gz]');if(gz){globe.zoom(+gz.dataset.gz);return}
 const ph=e.target.closest('#phint');if(ph){const l=$('#choices');if(l)scrollTo({top:l.getBoundingClientRect().top+scrollY-12,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 const nx=e.target.closest('[data-next]');if(nx){globe.peek(nx.dataset.next);return}
 const cr=e.target.closest('a.crow');if(cr&&!e.metaKey&&!e.ctrlKey){e.preventDefault();globe.fly(cr.dataset.r);return}
 const ch=e.target.closest('[data-chip]');if(ch){e.preventDefault();chip=ch.dataset.chip;if(ch.hasAttribute('data-clear')&&query){query='';$('#q').value='';$('#search').hidden=true;$('#searchBtn').setAttribute('aria-expanded','false')}shown=PAGE;if(location.hash.slice(1)!==region){const pv=NAV[NAV.length-2];if(pv&&pv.h===region)Object.assign(pv,{chip,query:'',y:0,shown:PAGE});location.hash=region}else{paint();scrollTo(0,0);fadeIn($('#feed'))}return}
 const f=e.target.closest('[data-dzf]');if(f){e.preventDefault();dzf=f.dataset.dzf;if(location.hash.slice(1)!=='ch-dvizh')location.hash='ch-dvizh';else{paint();fadeIn($('#feed'))}return}
 if(e.target.closest('[data-more]')){shown+=PAGE;paint();return}
 const tv=e.target.closest('[data-tgv]');if(tv){playTg(tv);return}
 const sh=e.target.closest('[data-share]');if(sh){navigator.share({title:document.title,url:document.querySelector('link[rel=canonical]').href}).catch(()=>{});return}
 const cp=e.target.closest('[data-copy]');if(cp){navigator.clipboard?.writeText(cp.dataset.copy).then(()=>{cp.textContent='Ссылка скопирована'},()=>{cp.textContent=cp.dataset.copy});return}
 const zb=e.target.closest('[data-zoom]');if(zb){openZoom(zb.dataset.zoom);return}
 const c=e.target.closest('button[data-id]');if(c){location.hash=c.dataset.id;return}
 const g=e.target.closest('button[data-go]');if(g){location.hash=g.dataset.go;return}
});
/* page changes (David, 21.12.2026, after his screen recording):
   opening / leaving an article = an iOS push (View Transitions, app.css); switching tabs (Новости, Движ, Карта, Поиск) = the content fades in,
   header and bottom bar stay live. The browser's own scroll restoring is off: on «back» it scrolled the article to the feed's old position
   for 5 frames before the feed appeared; NAV restores the position itself. */
try{history.scrollRestoration='manual'}catch(e){}
let lastH=location.hash.slice(1);
const depth=h=>{const v=parseHash(h);return !v?0:v.post?3:(v.map||v.dz||v.search)?2:1};
let uaT=false;addEventListener('popstate',e=>{uaT=!!e.hasUAVisualTransition});
addEventListener('hashchange',()=>{const h=location.hash.slice(1),a=depth(lastH),b=depth(h),ua=uaT;lastH=h;uaT=false;
 if(!a||!b||ua||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden){route();return}
 if(a<3&&b<3){route();const f=$('#feed');if(f.animate)f.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});return}
 if(!document.startViewTransition||innerWidth>760){route();fadeIn(b===3?$('#post'):$('#feed'));return}
 const cls=b===3?'vt-fwd':'vt-back',de=document.documentElement;de.classList.remove('vt-fwd','vt-back');de.classList.add(cls);
 try{const t=document.startViewTransition(()=>route());t.finished.finally(()=>de.classList.remove(cls))}catch(e){de.classList.remove(cls);route()}});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenus();if($('#soon').classList.contains('on'))$('#soon').querySelector('.x')?.click()}});

/* ---------- live posts: new Telegram posts within ~20-30 s, through the Cloudflare relay (worker/ne-live.js) ----------
   The GitHub bot still archives every post (with its photo) into data/<country>.json; until it does, live posts are kept in LIVEP
   and merged on top. Only countries that are open are asked for. Empty LIVE_RELAY = feature off (only the bot). */
const LIVE_RELAY=(()=>{try{return localStorage.getItem('nwRelay')||''}catch(e){return ''}})()||'https://ne-world.david030309.workers.dev/';
let LIVEP={};
fetch('hidden.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(a=>{HIDDEN=new Set(a)}).catch(()=>{});
fetch('hooks.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(o=>{HOOK=o||{};DV++;if(!$('#feedview').hidden)paint()}).catch(()=>{});
function mergeLive(d){for(const k in LIVEP){if(!d[k])continue;const list=d[k],ids=new Set(list.map(p=>p.id));
  LIVEP[k]=LIVEP[k].filter(p=>!ids.has(p.id)&&!HIDDEN.has(p.id));   // once the bot has a post, its archived copy wins
  if(LIVEP[k].length)d[k]=[...LIVEP[k],...list].sort(byDate)}return d}
const onFeedTop=()=>{const v=parseHash(location.hash.slice(1));return v&&!v.post&&!v.map&&scrollY<300}
let liveBusy=false;
/* only the open country's channel is asked (Движ → ehoschweiz), never in the background or on the globe page */
function liveKeys(){const v=parseHash(location.hash.slice(1));if(!v||v.map)return [];if(v.k==='eho'||v.dz)return ['eho'];return v.reg==='ch'||v.reg==='uk'?[v.reg]:[]}
function pollLive(){const ks=liveKeys();if(!LIVE_RELAY||liveBusy||document.visibilityState==='hidden'||!ks.length||!ks.some(k=>DATA[k]))return;liveBusy=true;
  import('./live/tg-live.mjs').then(m=>m.freshPosts(LIVE_RELAY,DATA,HIDDEN,ks)).then(fr=>{let n=0;
    for(const k in fr){const cur=LIVEP[k]||(LIVEP[k]=[]),ids=new Set(cur.map(p=>p.id));for(const p of fr[k])if(!ids.has(p.id)){cur.push(p);n++}}
    if(n){DATA=mergeLive(DATA);DV++;if(onFeedTop())paint()}
  }).catch(()=>{}).finally(()=>{liveBusy=false})}
/* newer posts from the bot or the scheduled tasks: re-ask the open countries' files (304 when nothing changed) */
function refreshPosts(){const ks=Object.keys(LOADED).filter(k=>LOADED[k]),was=DV;if(!ks.length)return;
 Promise.all(ks.map(k=>loadRegion(k,1))).then(()=>{if(DV!==was&&onFeedTop())paint()}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){pollLive();refreshPosts()}});
setInterval(pollLive,25e3);setInterval(refreshPosts,12e4);
const onLiveView=()=>{const v=parseHash(location.hash.slice(1));return v&&!v.post&&!v.dz&&!document.hidden};
setInterval(()=>{if(region==='ch'&&onLiveView()&&new Date().getMinutes()%5===1)loadCH().then(()=>{if(location.hash==='#ch-map')renderMap()})},6e4);
setInterval(()=>{if(region==='uk'&&onLiveView())loadUK().then(()=>{if(location.hash==='#uk-map')renderMapUK()})},12e4);
applyTheme();route();
// warm up the date formatters (the first one per time zone is slow) while the reader looks at the globe
(window.requestIdleCallback||(f=>setTimeout(f,800)))(()=>{for(const k in R){const tz=R[k].tz;if(!tz)continue;const d=new Date();
 DTF('ru-RU',{timeZone:tz,hour:'2-digit',minute:'2-digit'}).format(d);DTF('ru-RU',{timeZone:tz,day:'numeric',month:'long'}).format(d);DTF('ru-RU',{timeZone:tz}).format(d);DTF('ru-RU',{timeZone:tz,weekday:'long'}).format(d)}});
// back in the app after 10+ min away: reload so the news are fresh
{const K='nwAway',MIN=10*60e3;document.addEventListener('visibilitychange',()=>{try{
  if(document.hidden){sessionStorage.setItem(K,String(Date.now()));return}
  const t=+sessionStorage.getItem(K)||0;sessionStorage.removeItem(K);if(t&&Date.now()-t>MIN){const h=location.hash.slice(1);
   // on the globe page: start fresh with the welcome screen (David, 28.11.2026); anywhere else: reload the same page, no welcome screen
   if(!h||h==='globe'){sessionStorage.removeItem('nwIntro');location.replace(location.pathname)}else location.reload()}}catch(e){}})}
if(!window.Capacitor&&'serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* inside the iOS/Android app (it shows this live site, mobile/): status bar over the page, its text follows the theme; Android back = app history */
(()=>{const C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;const P=C.Plugins||{},H=document.documentElement;
 if(P.StatusBar){try{P.StatusBar.setOverlaysWebView({overlay:true})}catch(e){}let last='';const sync=()=>{const st=H.classList.contains('lt')&&!H.classList.contains('onmap')?'LIGHT':'DARK';if(st!==last){last=st;try{P.StatusBar.setStyle({style:st})}catch(e){}}};
  new MutationObserver(sync).observe(H,{attributes:true,attributeFilter:['class']});sync()}
 if(P.App)P.App.addListener('backButton',e=>{if(e&&e.canGoBack&&location.hash&&location.hash!=='#globe')history.back();else P.App.exitApp()})})();
/* ---------- motion helpers (21.12.2026) ---------- */
/* new content settles in softly instead of appearing at once */
function fadeIn(el){if(!el||el.hidden||!el.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'})}
/* photos: ones already in memory show at once, the rest fade in as they arrive (app.css: img.in / img.now) */
{const mark=i=>{if(i.complete&&i.naturalWidth)i.classList.add('in','now')};
 const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==='IMG')mark(n);else n.querySelectorAll&&n.querySelectorAll('img').forEach(mark)}
  clearTimeout(mo.t);mo.t=setTimeout(()=>document.querySelectorAll('#feed img:not(.in),#post img:not(.in)').forEach(i=>{if(i.complete)i.classList.add('in')}),3000)});
 ['#feed','#post'].forEach(s=>{const e=$(s);if(e)mo.observe(e,{childList:true,subtree:true})});
 document.querySelectorAll('#feed img,#post img').forEach(mark);
 const done=e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.closest&&t.closest('#feed,#post'))t.classList.add('in')};
 document.addEventListener('load',done,true);document.addEventListener('error',done,true)}
/* press feedback (.press): only after the finger rests 80 ms, gone as soon as it moves or the page scrolls; a quick tap flashes it */
{let el=null,t=0,x=0,y=0;const off=()=>{clearTimeout(t);if(el){const e=el;el=null;e.classList.remove('press')}};
 document.addEventListener('pointerdown',e=>{off();if(e.pointerType==='mouse')return;const a=e.target.closest('#feed a[href],#post a[href],.srq,.srub a,#chips a,.btn');if(!a)return;
  el=a;x=e.clientX;y=e.clientY;t=setTimeout(()=>{if(el)el.classList.add('press')},80)},{passive:true});
 document.addEventListener('pointermove',e=>{if(el&&Math.hypot(e.clientX-x,e.clientY-y)>8)off()},{passive:true});
 document.addEventListener('pointercancel',off,{passive:true});addEventListener('scroll',off,{passive:true});
 document.addEventListener('pointerup',()=>{if(!el)return;el.classList.add('press');clearTimeout(t);t=setTimeout(off,160)},{passive:true})}
/* photos start loading two screens ahead, so they are there when the reader arrives (iOS starts lazy photos too late) */
{const io=window.IntersectionObserver&&new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);(e.target.tagName==='IMG'?[e.target]:e.target.querySelectorAll('img[loading=lazy]')).forEach(i=>{i.loading='eager'})}},{rootMargin:'1800px 0px'});
 if(io)new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.querySelectorAll){if(n.matches('.row'))io.observe(n);n.querySelectorAll('.row').forEach(r=>io.observe(r));n.querySelectorAll('img[loading=lazy]').forEach(i=>{if(!i.closest('.row'))io.observe(i)})}}).observe($('#feed'),{childList:true,subtree:true})}
/* tapping the tab you are already on scrolls back to the top, like in iOS apps */
document.addEventListener('click',e=>{const a=e.target.closest('#bnav .bn.on');if(!a||a.dataset.bn==='search'&&$('#sq'))return;
 if(scrollY>0){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}},true);
}
// Fresh version check: the iPhone app (and any browser) can keep an old index.html for up to 10 min.
// Ask the server for the current page, compare the app.js version, and reload once with a new address if it changed.
{const cur=(document.querySelector('script[src*="app.js?v="]')||{}).src?.match(/v=(\d+)/)?.[1];
 const chk=()=>{if(!cur||!navigator.onLine)return;fetch('./?nc='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
  const v=(t.match(/app\.js\?v=(\d+)/)||[])[1];if(!v||+v<=+cur)return;
  try{if(sessionStorage.nwUpd===v)return;sessionStorage.nwUpd=v}catch(e){}
  location.replace(location.pathname+'?u='+v+location.hash)}).catch(()=>{})};
 setTimeout(chk,4000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()})}

