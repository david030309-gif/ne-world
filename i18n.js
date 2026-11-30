/* Ne Globus — interface languages: ru (original), en, de, fr.
   The news texts come translated from i18n/<lang>/<country>.json (written by a scheduled task);
   everything the app itself writes is translated here: exact phrases (D), and patterns for dates, counts and «A · B» lines.
   Russian stays the source: the app is written in Russian and this layer swaps the words in the page as it is drawn. */
(()=>{
const LANGS={ru:'Русский',en:'English',de:'Deutsch',fr:'Français'};
let lang='ru';try{lang=localStorage.getItem('nwLang')||'ru'}catch(e){}
if(!LANGS[lang])lang='ru';
const LOC={ru:'ru-RU',en:'en-GB',de:'de-CH',fr:'fr-FR'}[lang];
document.documentElement.lang=lang;

// [ru, en, de, fr]
const W=`Главная|Top stories|Top|À la une
Швейцария|Switzerland|Schweiz|Suisse
Британия|Britain|Grossbritannien|Royaume-Uni
Лондон|London|London|Londres
Лондон и Британия|London and Britain|London und Grossbritannien|Londres et Royaume-Uni
Монако и Ницца|Monaco and Nice|Monaco und Nizza|Monaco et Nice
Монако|Monaco|Monaco|Monaco
Ницца|Nice|Nizza|Nice
Израиль|Israel|Israel|Israël
Германия|Germany|Deutschland|Allemagne
Франция|France|Frankreich|France
Тель-Авив|Tel Aviv|Tel Aviv|Tel-Aviv
Иерусалим|Jerusalem|Jerusalem|Jérusalem
Хайфа|Haifa|Haifa|Haïfa
Транспорт|Transport|Verkehr|Transports
Экономика|Economy|Wirtschaft|Économie
Происшествия|Incidents|Vorfälle|Faits divers
Политика|Politics|Politik|Politique
Общество|Society|Gesellschaft|Société
Здоровье|Health|Gesundheit|Santé
Спорт|Sport|Sport|Sport
Мир|World|Welt|Monde
Афиша|What's on|Veranstaltungen|Agenda
Главное за ночь|Overnight|Über Nacht|Cette nuit
Тусовки|Parties|Partys|Soirées
Нетворкинг|Networking|Networking|Networking
Безопасность|Security|Sicherheit|Sécurité
Технологии|Technology|Technologie|Technologie
Движ|Dvizh|Dvizh|Dvizh
Движ — ehoschweiz|Dvizh — ehoschweiz|Dvizh — ehoschweiz|Dvizh — ehoschweiz
день|day|Tag|jour
дня|days|Tage|jours
дней|days|Tage|jours
Всё|All|Alle|Tout
Видео|Videos|Videos|Vidéos
Фото|Photos|Fotos|Photos
От подписчиков|From readers|Von Lesern|Des lecteurs
От подписчика|From a reader|Von einem Leser|D'un lecteur
Срочно|Breaking|Eilmeldung|Urgent
Новости|News|News|Actualités
Реклама|Advertisement|Anzeige|Publicité
Карта|Map|Karte|Carte
Карта событий|Events map|Eventkarte|Carte des événements
Также важно|Also important|Ebenfalls wichtig|À lire aussi
Другие страны|Other countries|Andere Länder|Autres pays
Все страны на глобусе|All countries on the globe|Alle Länder auf dem Globus|Tous les pays sur le globe
Все страны|All countries|Alle Länder|Tous les pays
Германия и Франция скоро|Germany and France coming soon|Deutschland und Frankreich folgen bald|Allemagne et France bientôt
Загружаем…|Loading…|Wird geladen…|Chargement…
В этой рубрике пока нет новостей.|No news in this section yet.|In dieser Rubrik gibt es noch keine News.|Pas encore d'actualités dans cette rubrique.
Поделиться|Share|Teilen|Partager
Отправить…|Send…|Senden…|Envoyer…
Скопировать ссылку|Copy link|Link kopieren|Copier le lien
Ссылка скопирована|Link copied|Link kopiert|Lien copié
Ещё по теме|More on this|Mehr zum Thema|Sur le même sujet
Следующая новость|Next story|Nächste Meldung|Article suivant
Читать в Telegram ↗|Read on Telegram ↗|Auf Telegram lesen ↗|Lire sur Telegram ↗
Смотреть видео в Telegram ↗|Watch on Telegram ↗|Video auf Telegram ansehen ↗|Voir la vidéo sur Telegram ↗
Весь «Движ»|All of Dvizh|Ganzes Dvizh|Tout Dvizh
Новость не найдена|Story not found|Meldung nicht gefunden|Article introuvable
Этой новости больше нет на сайте.|This story is no longer on the site.|Diese Meldung ist nicht mehr auf der Website.|Cet article n'est plus sur le site.
Где вы находитесь?|Where are you?|Wo sind Sie?|Où êtes-vous ?
Русскоязычные новости там, где вы живёте. Выберите страну на глобусе или в списке — лента подстроится под неё.|News where you live. Pick a country on the globe or in the list and the feed adapts to it.|News dort, wo Sie leben. Wählen Sie ein Land auf dem Globus oder in der Liste, der Feed passt sich an.|L'actualité là où vous vivez. Choisissez un pays sur le globe ou dans la liste : le fil s'adapte.
О проекте|About|Über uns|À propos
Контакты|Contact|Kontakt|Contact
Реклама в Ne Globus|Advertise with Ne Globus|Werben auf Ne Globus|Publicité sur Ne Globus
Конфиденциальность|Privacy|Datenschutz|Confidentialité
Импрессум|Imprint|Impressum|Mentions légales
К содержанию|Skip to content|Zum Inhalt|Aller au contenu
О сайте|About the site|Über die Website|À propos du site
Скоро|Coming soon|Demnächst|Bientôt
скоро|coming soon|demnächst|bientôt
открыть ленту|open the feed|Feed öffnen|ouvrir le fil
Сменить страну|Change country|Land wechseln|Changer de pays
Поиск по новостям|Search the news|News durchsuchen|Rechercher
Светлая тема|Light theme|Helles Design|Thème clair
Тёмная тема|Dark theme|Dunkles Design|Thème sombre
Ещё рубрики|More sections|Weitere Rubriken|Autres rubriques
Разделы|Sections|Bereiche|Rubriques
Рубрики|Topics|Rubriken|Thèmes
Язык|Language|Sprache|Langue
Приблизить глобус|Zoom in|Hineinzoomen|Zoomer
Отдалить глобус|Zoom out|Herauszoomen|Dézoomer
Глобус: выберите страну|Globe: choose a country|Globus: Land wählen|Globe : choisissez un pays
Закрыть|Close|Schliessen|Fermer
Швейцария сейчас|Switzerland now|Schweiz jetzt|La Suisse maintenant
Британия сейчас|Britain now|Grossbritannien jetzt|Le Royaume-Uni maintenant
Израиль сейчас|Israel now|Israel jetzt|Israël maintenant
Лазурка сейчас|Riviera now|Riviera jetzt|La Riviera maintenant
Выбрать свой город|Choose your city|Eigene Stadt wählen|Choisir ma ville
Открыть карту|Open the map|Karte öffnen|Ouvrir la carte
Открыть карту событий|Open the events map|Eventkarte öffnen|Ouvrir la carte des événements
Ближайшие события|Coming up|Demnächst|Prochainement
Идёт сейчас|On now|Läuft gerade|En cours
сейчас|now|jetzt|en cours
Определить по геолокации|Use my location|Standort verwenden|Utiliser ma position
Найти свой город или деревню|Find your town or village|Stadt oder Dorf suchen|Trouver votre ville ou village
Сбросить|Reset|Zurücksetzen|Réinitialiser
Ничего не нашли|Nothing found|Nichts gefunden|Aucun résultat
Поиск сейчас недоступен|Search is unavailable right now|Suche gerade nicht verfügbar|Recherche indisponible pour le moment
Определяем…|Locating…|Wird ermittelt…|Localisation…
Геолокация недоступна, выберите город из списка|Location is unavailable, choose a city from the list|Standort nicht verfügbar, bitte Stadt wählen|Position indisponible, choisissez une ville
Похоже, вы сейчас не здесь — выберите город из списка|Looks like you're not here right now — choose a city from the list|Sie scheinen nicht hier zu sein — bitte Stadt wählen|Vous ne semblez pas être ici — choisissez une ville
Не получилось — выберите город из списка|That didn't work — choose a city from the list|Hat nicht geklappt — bitte Stadt wählen|Échec — choisissez une ville
Нет доступа к геолокации — найдите город поиском|No location access — search for your city|Kein Standortzugriff — Stadt suchen|Pas d'accès à la position — cherchez votre ville
Прислать видео в Telegram ↗|Send us a video on Telegram ↗|Video auf Telegram schicken ↗|Envoyer une vidéo sur Telegram ↗
Участвовать в Telegram ↗|Enter on Telegram ↗|Auf Telegram mitmachen ↗|Participer sur Telegram ↗
Пост о розыгрыше в Telegram|Giveaway post on Telegram|Gewinnspiel-Post auf Telegram|Publication du concours sur Telegram
Итоги — в канале|Winners announced in the channel|Gewinner im Kanal|Résultats sur la chaîne
до концерта|until the concert|bis zum Konzert|avant le concert
Здесь пока пусто.|Nothing here yet.|Hier ist noch nichts.|Rien pour l'instant.
Лазурка Live|Riviera Live|Riviera Live|Riviera Live
Сейчас идёт|On now|Läuft gerade|En cours
Новости недели на карте|This week's news on the map|News der Woche auf der Karte|L'actualité de la semaine sur la carte
Прямо сейчас ничего — смотрите, что дальше.|Nothing on right now — see what's next.|Gerade nichts — schauen Sie, was kommt.|Rien en ce moment — voyez la suite.
Скоро добавим новые.|More coming soon.|Bald kommen neue dazu.|D'autres arrivent bientôt.
Нажмите на точку, чтобы открыть событие. Карта — Монако и Ницца.|Tap a dot to open the event. Map: Monaco and Nice.|Tippen Sie auf einen Punkt, um das Event zu öffnen. Karte: Monaco und Nizza.|Touchez un point pour ouvrir l'événement. Carte : Monaco et Nice.
Погода и море — в реальном времени|Weather and sea in real time|Wetter und Meer in Echtzeit|Météo et mer en temps réel
события обновляются дважды в день|events updated twice a day|Events zweimal täglich aktualisiert|événements mis à jour deux fois par jour
погода, море и события на карте|weather, sea and events on the map|Wetter, Meer und Events auf der Karte|météo, mer et événements sur la carte
Время зажигания свечей загружается|Candle-lighting time is loading|Kerzenzünden wird geladen|Allumage des bougies en cours de chargement
Ханука начинается сегодня вечером|Hanukkah begins tonight|Chanukka beginnt heute Abend|Hanoucca commence ce soir
поезда, дороги, лавины и предупреждения|trains, roads, avalanches and alerts|Züge, Strassen, Lawinen und Warnungen|trains, routes, avalanches et alertes
метро, дороги, погода, наводнения|Tube, roads, weather, floods|U-Bahn, Strassen, Wetter, Hochwasser|métro, routes, météo, inondations
Транспорт live|Transport live|Verkehr live|Transports en direct
Ne Alpy — новости Швейцарии на русском|Ne Alpy — news from Switzerland|Ne Alpy — News aus der Schweiz|Ne Alpy — l'actualité de la Suisse
Ne Mayfair — новости Лондона и Британии на русском|Ne Mayfair — news from London and Britain|Ne Mayfair — News aus London und Grossbritannien|Ne Mayfair — l'actualité de Londres et du Royaume-Uni
Ne Lazurka — новости Монако и Ниццы на русском|Ne Lazurka — news from Monaco and Nice|Ne Lazurka — News aus Monaco und Nizza|Ne Lazurka — l'actualité de Monaco et Nice
Ne Shabbat — новости Израиля на русском|Ne Shabbat — news from Israel|Ne Shabbat — News aus Israel|Ne Shabbat — l'actualité d'Israël
Ne Kaputt — новости Германии на русском|Ne Kaputt — news from Germany|Ne Kaputt — News aus Deutschland|Ne Kaputt — l'actualité de l'Allemagne
Ne Provence — новости Франции на русском|Ne Provence — news from France|Ne Provence — News aus Frankreich|Ne Provence — l'actualité de la France
Новости Швейцарии на русском|News from Switzerland|News aus der Schweiz|L'actualité de la Suisse
Новости Лондона и Британии на русском|News from London and Britain|News aus London und Grossbritannien|L'actualité de Londres et du Royaume-Uni
Новости Монако и Ниццы на русском|News from Monaco and Nice|News aus Monaco und Nizza|L'actualité de Monaco et Nice
Новости Израиля на русском|News from Israel|News aus Israel|L'actualité d'Israël
Главные события страны, важные изменения и повседневная жизнь — в одном русскоязычном приложении.|The country's main stories, important changes and everyday life, all in one app.|Die wichtigsten Ereignisse, Änderungen und der Alltag des Landes in einer App.|Les grands événements du pays, les changements importants et la vie quotidienne, dans une seule application.
Ne Globus — русскоязычные новости там, где вы живёте|Ne Globus — news where you live|Ne Globus — News dort, wo Sie leben|Ne Globus — l'actualité là où vous vivez
Движ — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy
пишем своими словами, со ссылкой на источник|written in our own words, with a link to the source|in eigenen Worten, mit Link zur Quelle|rédigé avec nos mots, avec un lien vers la source
Перевод скоро|Translation coming soon|Übersetzung folgt|Traduction bientôt
на русском|in Russian|auf Russisch|en russe
Интерфейс переведён, часть новостей ещё на русском|Interface translated; some stories are still in Russian|Oberfläche übersetzt, manche Meldungen noch auf Russisch|Interface traduite ; certains articles sont encore en russe`;
const CITY=`Цюрих|Zurich|Zürich|Zurich
Женева|Geneva|Genf|Genève
Лугано|Lugano|Lugano|Lugano
Базель|Basel|Basel|Bâle
Берн|Bern|Bern|Berne
Лозанна|Lausanne|Lausanne|Lausanne
Люцерн|Lucerne|Luzern|Lucerne
Санкт-Галлен|St. Gallen|St. Gallen|Saint-Gall
Винтертур|Winterthur|Winterthur|Winterthour
Биль|Biel|Biel|Bienne
Тун|Thun|Thun|Thoune
Цуг|Zug|Zug|Zoug
Аарау|Aarau|Aarau|Aarau
Шаффхаузен|Schaffhausen|Schaffhausen|Schaffhouse
Фрибур|Fribourg|Freiburg|Fribourg
Невшатель|Neuchâtel|Neuenburg|Neuchâtel
Монтрё|Montreux|Montreux|Montreux
Сьон|Sion|Sitten|Sion
Кур|Chur|Chur|Coire
Локарно|Locarno|Locarno|Locarno
Интерлакен|Interlaken|Interlaken|Interlaken
Давос|Davos|Davos|Davos
Церматт|Zermatt|Zermatt|Zermatt
Санкт-Мориц|St. Moritz|St. Moritz|Saint-Moritz
Манчестер|Manchester|Manchester|Manchester
Эдинбург|Edinburgh|Edinburgh|Édimbourg
Бирмингем|Birmingham|Birmingham|Birmingham
Глазго|Glasgow|Glasgow|Glasgow
Ливерпуль|Liverpool|Liverpool|Liverpool
Лидс|Leeds|Leeds|Leeds
Бристоль|Bristol|Bristol|Bristol
Кембридж|Cambridge|Cambridge|Cambridge
Оксфорд|Oxford|Oxford|Oxford
Брайтон|Brighton|Brighton|Brighton
Ньюкасл|Newcastle|Newcastle|Newcastle
Шеффилд|Sheffield|Sheffield|Sheffield
Ноттингем|Nottingham|Nottingham|Nottingham
Кардифф|Cardiff|Cardiff|Cardiff
Белфаст|Belfast|Belfast|Belfast
Абердин|Aberdeen|Aberdeen|Aberdeen
Бат|Bath|Bath|Bath
Йорк|York|York|York
Саутгемптон|Southampton|Southampton|Southampton
Беэр-Шева|Beersheba|Be'er Sheva|Beer-Sheva
Ашдод|Ashdod|Aschdod|Ashdod
Ришон-ле-Цион|Rishon LeZion|Rishon LeZion|Rishon LeZion
Петах-Тиква|Petah Tikva|Petach Tikwa|Petah Tikva
Нетания|Netanya|Netanja|Netanya
Герцлия|Herzliya|Herzlia|Herzliya
Рамат-Ган|Ramat Gan|Ramat Gan|Ramat Gan
Холон|Holon|Holon|Holon
Бат-Ям|Bat Yam|Bat Jam|Bat Yam
Ашкелон|Ashkelon|Aschkelon|Ashkelon
Реховот|Rehovot|Rechovot|Rehovot
Модиин|Modi'in|Modiin|Modiin
Кфар-Саба|Kfar Saba|Kfar Saba|Kfar Saba
Раанана|Ra'anana|Ra'anana|Ra'anana
Хадера|Hadera|Chadera|Hadera
Кармиэль|Karmiel|Karmiel|Karmiel
Акко|Acre|Akko|Saint-Jean-d'Acre
Нагария|Nahariya|Naharija|Nahariya
Тверия|Tiberias|Tiberias|Tibériade
Арад|Arad|Arad|Arad
Эйлат|Eilat|Eilat|Eilat
море|sea|Meer|mer`;
const D={};const ix={en:1,de:2,fr:3}[lang];
if(ix)for(const l of (W+'\n'+CITY).split('\n')){const a=l.split('|');if(a.length===4)D[a[0]]=a[ix]}

const MONTHS={ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']};
const MSHORT=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'],MSH2={'февр':1,'сент':8,'нояб':10};
const mname=(i,short)=>new Date(2026,i,15).toLocaleDateString(LOC,{month:short?'short':'long'});
const P={   // plural nouns: [ru-forms regex, en, de, fr] → singular/plural
 'новость|новости|новостей':[['story','stories'],['Meldung','Meldungen'],['article','articles']],
 'просмотр|просмотра|просмотров':[['view','views'],['Aufruf','Aufrufe'],['vue','vues']],
 'день|дня|дней':[['day','days'],['Tag','Tage'],['jour','jours']],
 'событие|события|событий':[['event','events'],['Event','Events'],['événement','événements']]};
const plural=(n,ruWord)=>{for(const k in P)if(k.split('|').includes(ruWord)){const f=P[k][ix-1];const one=lang==='fr'?n<2:n==1;return one?f[0]:f[1]}return ruWord};
const PAT=[
 [/^Все новости (.+)$/,m=>({en:'All news: ',de:'Alle News: ',fr:'Toute l\'actualité : '}[lang])+tr({'Швейцарии':'Швейцария','Британии':'Британия','Монако и Ниццы':'Монако и Ницца','Израиля':'Израиль'}[m[1]]||m[1])],
 [/^← Все новости (.+)$/,m=>'← '+tr('Все новости '+m[1])],
 [/^← (.+)$/,m=>'← '+tr(m[1])],
 [/^(сегодня|вчера), (\d\d:\d\d)$/,m=>({сегодня:{en:'today',de:'heute',fr:'aujourd\'hui'},вчера:{en:'yesterday',de:'gestern',fr:'hier'}}[m[1]][lang])+', '+m[2]],
 [/^(Сегодня|Вчера), (\d{1,2}) ([а-я]+)$/,m=>({Сегодня:{en:'Today',de:'Heute',fr:'Aujourd\'hui'},Вчера:{en:'Yesterday',de:'Gestern',fr:'Hier'}}[m[1]][lang])+', '+date(m[2],m[3])],
 [/^([А-Я][а-я]+), (\d{1,2}) ([а-я]+)$/,m=>{const d=dateObj(m[2],m[3]);return d?d.toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase()):m[0]}],
 [/^(\d{1,2}) ([а-я]+), (\d\d:\d\d)$/,m=>date(m[1],m[2])+', '+m[3]],
 [/^(\d{1,2}) ([а-я]+)$/,m=>MONTHS.ru.includes(m[2])||MSHORT.includes(m[2])||MSH2[m[2]]!=null?date(m[1],m[2]):null],
 [/^(.+): пишем своими словами, со ссылкой на источник$/,m=>m[1]+': '+tr('пишем своими словами, со ссылкой на источник')],
 [/^Показать ещё (\d+) ([а-я]+)$/,m=>({en:'Show ',de:'',fr:'Afficher '}[lang])+m[1]+' '+({en:'more ',de:'weitere ',fr:''}[lang])+plural(+m[1],m[2])+({en:'',de:' anzeigen',fr:' de plus'}[lang])],
 [/^([\d,]+)( тыс\.)? ([а-я]+)$/,m=>P[Object.keys(P).find(k=>k.split('|').includes(m[3]))]?num(m[1],m[2])+' '+plural(+m[1].replace(',','.'),m[3]):null],
 [/^([\d,]+) тыс\.$/,m=>num(m[1],' тыс.')],
 [/^Источник: (.+)$/,m=>({en:'Source: ',de:'Quelle: ',fr:'Source : '}[lang])+m[1]],
 [/^Фото: $/,m=>({en:'Photo: ',de:'Foto: ',fr:'Photo : '}[lang])],
 [/^Мой город: (.+)$/,m=>({en:'My city: ',de:'Meine Stadt: ',fr:'Ma ville : '}[lang])+tr(m[1])],
 [/^По запросу «(.+)» ничего не нашли\.$/,m=>({en:`Nothing found for «${m[1]}».`,de:`Nichts gefunden für «${m[1]}».`,fr:`Aucun résultat pour «${m[1]}».`}[lang])],
 [/^(.+?) (-?\d+°)$/,m=>D[m[1]]?D[m[1]]+' '+m[2]:null],
 [/^Розыгрыш$/,()=>({en:'Giveaway',de:'Verlosung',fr:'Concours'}[lang])],
 [/^2 билета на концерт$/,()=>({en:'2 concert tickets',de:'2 Konzerttickets',fr:'2 places de concert'}[lang])],
 [/^Подпишись на$/,()=>({en:'Follow',de:'Folge',fr:'Abonne-toi à'}[lang])],
 [/^двери в (\d\d:\d\d)$/,m=>({en:'doors ',de:'Einlass ',fr:'ouverture '}[lang])+m[1]],
 [/^14 декабря$/,()=>date('14','декабря')],
 [/^ehoschweiz$/,()=>null],
 [/^— видео, фото и истории молодёжной Швейцарии\. Есть своё видео\?$/,()=>({en:'— videos, photos and stories from young Switzerland. Got a video?',de:'— Videos, Fotos und Geschichten der jungen Schweiz. Hast du ein Video?',fr:'— vidéos, photos et histoires de la jeune Suisse. Tu as une vidéo ?'}[lang])],
 [/^(\d+) (событие|события|событий) на карте$/,m=>m[1]+' '+plural(+m[1],m[2])+({en:' on the map',de:' auf der Karte',fr:' sur la carte'}[lang])],
 [/^(\d+) (событие идёт|события идут|событий идут) сейчас$/,m=>m[1]+({en:' on now',de:' laufen gerade',fr:' en cours'}[lang])],
 [/^Ханука через (\d+) ([а-я]+)$/,m=>({en:`Hanukkah in ${m[1]} ${plural(+m[1],m[2])}`,de:`Chanukka in ${m[1]} ${plural(+m[1],m[2])}`,fr:`Hanoucca dans ${m[1]} ${plural(+m[1],m[2])}`}[lang])],
 [/^Ханука, (\d+)-я свеча$/,m=>({en:`Hanukkah, candle ${m[1]}`,de:`Chanukka, ${m[1]}. Kerze`,fr:`Hanoucca, ${m[1]}e bougie`}[lang])],
 [/^Шаббат: свечи в пятницу (\d\d:\d\d) Иерусалим, (\d\d:\d\d) Тель-Авив$/,m=>({en:`Shabbat: candles on Friday ${m[1]} Jerusalem, ${m[2]} Tel Aviv`,de:`Schabbat: Kerzen am Freitag ${m[1]} Jerusalem, ${m[2]} Tel Aviv`,fr:`Shabbat : bougies vendredi ${m[1]} Jérusalem, ${m[2]} Tel-Aviv`}[lang])],
 [/^исход около (\d\d:\d\d)$/,m=>({en:'ends about ',de:'Ende gegen ',fr:'fin vers '}[lang])+m[1]],
 [/^Сейчас шаббат, исход около (\d\d:\d\d)$/,m=>({en:'Shabbat now, ends about ',de:'Jetzt Schabbat, Ende gegen ',fr:'C\'est Shabbat, fin vers '}[lang])+m[1]],
 [/^(\d+) нарушени[ея]й? в работе транспорта$/,m=>m[1]+({en:' transport disruptions',de:' Störungen im Verkehr',fr:' perturbations des transports'}[lang])],
 [/^(\d+) затруднени[ея]й? на дорогах( Лондона)?$/,m=>m[1]+({en:' road problems',de:' Behinderungen auf den Strassen',fr:' difficultés sur les routes'}[lang])+(m[2]?({en:' in London',de:' in London',fr:' à Londres'}[lang]):'')],
 [/^(\d+) предупреждени[ея]й? властей$/,m=>m[1]+({en:' official alerts',de:' Behördenwarnungen',fr:' alertes officielles'}[lang])],
 [/^(\d+) лини[яи]й? метро с нарушениями в работе$/,m=>m[1]+({en:' Tube lines disrupted',de:' U-Bahn-Linien mit Störungen',fr:' lignes de métro perturbées'}[lang])],
 [/^(.+)( — )(.+)$/,m=>{const a=tr(m[1]),b=tr(m[3]);return a!==m[1]||b!==m[3]?a+m[2]+b:null}],
];
function num(n,thous){return thous?n+({en:'k',de:' Tsd.',fr:' k'}[lang]):n}
function dateObj(d,mo){let i=MONTHS.ru.indexOf(mo);if(i<0)i=MSHORT.indexOf(mo);if(i<0&&MSH2[mo]!=null)i=MSH2[mo];if(i<0)return null;const now=new Date(),y=now.getFullYear(),dt=new Date(y,i,+d);if(dt-now>200*864e5)dt.setFullYear(y-1);if(now-dt>200*864e5)dt.setFullYear(y+1);return dt}
function date(d,mo){const dt=dateObj(d,mo);if(!dt)return d+' '+mo;const short=(MSHORT.includes(mo)||MSH2[mo]!=null)&&!MONTHS.ru.includes(mo);return dt.toLocaleDateString(LOC,{day:'numeric',month:short?'short':'long'})}
/* translate one string: exact phrase, else each « · » part, else patterns */
function tr(s){if(lang==='ru'||s==null)return s;const orig=s;s=String(s).replace(/\u00a0/g,' ');const t=s.trim();if(!t||!/[А-Яа-яЁё]/.test(t))return s;
 if(D[t]!=null)return s.replace(t,D[t]);
 if(t.includes(' · ')){const parts=t.split(' · ').map(x=>String(tr(x)).replace(/\u00a0/g,' '));const j=parts.join(' · ');if(j!==t)return s.replace(t,j)}
 if(t.startsWith(', ')){const r=tr(t.slice(2));if(r!==t.slice(2))return s.replace(t,', '+r)}
 for(const [re,f] of PAT){const m=t.match(re);if(m){const r=f(m);if(r!=null&&r!==t)return s.replace(t,r)}}
 return orig}
/* walk the page: text nodes and a few attributes. The news texts themselves (headlines, bodies) are not touched here */
const SKIP='.body,.rt,.rs,.st,.ltt,.lb,.ah,.tt:not(.tnote .tt),script,style,.lmap .leaflet-tile-pane,svg';
function walk(root){if(lang==='ru'||!root)return;
 if(root.nodeType===3){const p=root.parentElement;if(p&&!p.closest(SKIP)){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v}return}
 if(root.nodeType!==1||root.closest&&root.closest(SKIP))return;
 for(const a of ['aria-label','placeholder','alt','title']){const v=root.getAttribute&&root.getAttribute(a);if(v){const t=tr(v);if(t!==v)root.setAttribute(a,t)}}
 const it=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>{const e=n.nodeType===1?n:n.parentElement;return e&&e.closest(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
 let n;while(n=it.nextNode()){if(n.nodeType===3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else for(const a of ['aria-label','placeholder','alt','title']){const v=n.getAttribute(a);if(v){const t=tr(v);if(t!==v)n.setAttribute(a,t)}}}}
let busy=false;
if(lang!=='ru'){const mo=new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)}}finally{busy=false}});
 const start=()=>{walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start)}
window.NWI18N={lang,LANGS,LOC,tr,
 set(l){try{localStorage.setItem('nwLang',l)}catch(e){}location.reload()},
 title(s){return tr(s)},walk};
})();
