/* Glob — interface languages: ru (original), en, de, fr.
   The news texts come translated from i18n/<lang>/<country>.json (written by a scheduled task);
   everything the app itself writes is translated here: exact phrases (D), and patterns for dates, counts and «A · B» lines.
   Russian stays the source: the app is written in Russian and this layer swaps the words in the page as it is drawn. */
(()=>{
const LANGS={ru:'Русский',en:'English'};   // German and French were switched off on 30.11.2026 (David); their tables below stay for later
let lang='ru';try{lang=localStorage.getItem('nwLang')||'ru'}catch(e){}
if(!LANGS[lang])lang='ru';
const LOC={ru:'ru-RU',en:'en-GB',de:'de-CH',fr:'fr-FR'}[lang];
document.documentElement.lang=lang;

// [ru, en, de, fr]
const W=`Главная|Top stories|Top|À la une
Швейцария|Switzerland|Schweiz|Suisse
Великобритания|United Kingdom|Grossbritannien|Royaume-Uni
Лондон|London|London|Londres
Монако и Ницца|Monaco and Nice|Monaco und Nizza|Monaco et Nice
Монако|Monaco|Monaco|Monaco
Ницца|Nice|Nizza|Nice
Израиль|Israel|Israel|Israël
Германия|Germany|Deutschland|Allemagne
Франция|France|Frankreich|France
ОАЭ|UAE|VAE|EAU
Тель-Авив|Tel Aviv|Tel Aviv|Tel-Aviv
ОАЭ сейчас|UAE now|VAE jetzt|Les EAU maintenant
Недвижимость|Property|Immobilien|Immobilier
Погода, цены, транспорт и события Эмиратов|Weather, prices, transport and events in the Emirates|Wetter, Preise, Verkehr und Events in den Emiraten|Météo, prix, transports et événements aux Émirats
Новости ОАЭ на русском: недвижимость, цены, транспорт, события и жизнь в Эмиратах. Ne Habibi.|News from the UAE in Russian: property, prices, transport, events and life in the Emirates. Ne Habibi.|News aus den VAE auf Russisch. Ne Habibi.|L'actualité de Dubaï et des EAU en russe. Ne Habibi.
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
Назад|Back|Zurück|Retour
Поиск|Search|Suche|Recherche
Недавние запросы|Recent searches|Letzte Suchen|Recherches récentes
Показать ещё|Show more|Mehr anzeigen|Afficher plus
Очистить|Clear|Löschen|Effacer
Ищем в архиве…|Searching the archive…|Suche im Archiv…|Recherche dans les archives…
Страны|Countries|Länder|Pays
Ссылка скопирована|Link copied|Link kopiert|Lien copié
Показать более ранние новости|Show earlier news|Ältere Nachrichten zeigen|Afficher les nouvelles plus anciennes
Назад к ленте|Back to the feed|Zurück zum Feed|Retour au fil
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
Самое читаемое за неделю|Most read this week|Meistgelesen der Woche|Les plus lus de la semaine
По данным ЕЦБ на|ECB reference rate,|Laut EZB am|Selon la BCE au
Выберите страну на глобусе или в списке ниже|Pick your country on the globe or in the list below|Wählen Sie Ihr Land auf dem Globus oder in der Liste unten|Choisissez votre pays sur le globe ou dans la liste ci-dessous
Русскоязычные новости|Russian-language news|Russischsprachige Nachrichten|L'actualité en russe
Русскоязычные новости там, где вы живёте. Выберите страну на глобусе или в списке — лента подстроится под неё.|News where you live. Pick a country on the globe or in the list and the feed adapts to it.|News dort, wo Sie leben. Wählen Sie ein Land auf dem Globus oder in der Liste, der Feed passt sich an.|L'actualité là où vous vivez. Choisissez un pays sur le globe ou dans la liste : le fil s'adapte.
О проекте|About|Über uns|À propos
Контакты|Contact|Kontakt|Contact
Все|All|Alle|Tout
Нажмите на значок, чтобы увидеть событие.|Tap a marker to see the event.|Tippen Sie auf ein Symbol, um das Ereignis zu sehen.|Touchez un marqueur pour voir l’événement.
Все новости|All news|Alle Nachrichten|Toutes les actualités
Читать брифинг|Read the briefing|Briefing lesen|Lire le briefing
Реклама в Glob|Advertise with Glob|Werben auf Glob|Publicité sur Glob
Здесь могла быть ваша реклама|Your ad could be here|Hier könnte Ihre Werbung stehen|Votre publicité ici
На правах рекламы|Sponsored|Anzeige|Contenu sponsorisé
Русскоязычные читатели в Швейцарии, Великобритании, Монако, Ницце и Израиле. Пост, баннер или спецпроект — в одной стране или во всех.|Russian-speaking readers in Switzerland, Britain, Monaco, Nice and Israel. A post, a banner or a special project, in one country or in all of them.|Russischsprachige Leser in der Schweiz, in Grossbritannien, Monaco, Nizza und Israel. Beitrag, Banner oder Sonderprojekt, in einem Land oder in allen.|Des lecteurs russophones en Suisse, au Royaume-Uni, à Monaco, à Nice et en Israël. Publication, bannière ou opération spéciale, dans un pays ou dans tous.
Купить рекламу|Buy an ad|Werbung buchen|Acheter une publicité
Купить рекламу ↗|Buy an ad ↗|Werbung buchen ↗|Acheter une publicité ↗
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
Приблизить|Zoom in|Hineinzoomen|Zoomer
Отдалить|Zoom out|Herauszoomen|Dézoomer
Не удалось загрузить новости|Could not load the news|Nachrichten konnten nicht geladen werden|Impossible de charger les actualités
Не удалось загрузить новости. Проверьте интернет и попробуйте ещё раз.|Could not load the news. Check your connection and try again.|Nachrichten konnten nicht geladen werden. Prüfen Sie die Verbindung und versuchen Sie es erneut.|Impossible de charger les actualités. Vérifiez votre connexion et réessayez.
Повторить|Try again|Erneut versuchen|Réessayer
Приблизить глобус|Zoom in|Hineinzoomen|Zoomer
Отдалить глобус|Zoom out|Herauszoomen|Dézoomer
Глобус: выберите страну|Globe: choose a country|Globus: Land wählen|Globe : choisissez un pays
Закрыть|Close|Schliessen|Fermer
Швейцария сейчас|Switzerland now|Schweiz jetzt|La Suisse maintenant
Великобритания сейчас|The UK now|Grossbritannien jetzt|Le Royaume-Uni maintenant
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
Израиль Live|Israel Live|Israel Live|Israel Live
Поезда live|Trains live|Züge live|Trains en direct
Поезд live|Live train|Zug live|Train en direct
Железная дорога|Railway|Eisenbahn|Chemin de fer
Лёгкое метро|Light rail|Stadtbahn|Métro léger
Поезд Israel Railways|Israel Railways train|Zug der Israel Railways|Train Israel Railways
Землетрясения|Earthquakes|Erdbeben|Séismes
Землетрясения за 30 дней|Earthquakes in the last 30 days|Erdbeben der letzten 30 Tage|Séismes des 30 derniers jours
Землетрясение M2+ за 30 дней|Earthquake M2+ in 30 days|Erdbeben M2+ in 30 Tagen|Séisme M2+ en 30 jours
Лёгкое метро и трамвай|Light rail and tram|Stadtbahn und Tram|Métro léger et tram
Новости на карте|News on the map|Nachrichten auf der Karte|Actualités sur la carte
Средиземное море|Mediterranean Sea|Mittelmeer|Mer Méditerranée
Красное море, Эйлат|Red Sea, Eilat|Rotes Meer, Eilat|Mer Rouge, Eilat
UV-индекс|UV index|UV-Index|Indice UV
Безопасность|Security|Sicherheit|Sécurité
Технологии|Technology|Technologie|Technologie
Мёртвое море|Dead Sea|Totes Meer|Mer Morte
Загружаем данные USGS…|Loading USGS data…|USGS-Daten werden geladen…|Chargement des données USGS…
За 30 дней толчков сильнее M2 не было.|No quakes above M2 in the last 30 days.|Keine Beben über M2 in den letzten 30 Tagen.|Aucun séisme au-dessus de M2 en 30 jours.
Метки с датой — события, точки — транспорт и ДТП. Цифры на карте — погода сейчас.|Pins with a date are events, dots are transport and accidents. The numbers on the map are the weather now.|Stecknadeln mit Datum sind Veranstaltungen, Punkte Verkehr und Unfälle. Die Zahlen auf der Karte zeigen das aktuelle Wetter.|Les repères datés sont des événements, les points le trafic et les accidents. Les chiffres sur la carte indiquent la météo actuelle.
Транспорт и ДТП|Transport and accidents|Verkehr und Unfälle|Transports et accidents
Погода, море и воздух — в реальном времени · новости обновляются дважды в день|Weather, sea and air in real time · news updated twice a day|Wetter, Meer und Luft in Echtzeit · Nachrichten zweimal täglich|Météo, mer et air en temps réel · actualités deux fois par jour
Погода, море и воздух — в реальном времени · события и дороги обновляются дважды в день|Weather, sea and air in real time · events and roads updated twice a day|Wetter, Meer und Luft in Echtzeit · Veranstaltungen und Straßen zweimal täglich aktualisiert|Météo, mer et air en temps réel · événements et routes mis à jour deux fois par jour
погода, море и новости на карте|weather, sea and news on the map|Wetter, Meer und Nachrichten auf der Karte|météo, mer et actualités sur la carte
Тверия|Tiberias|Tiberias|Tibériade
Эйлат|Eilat|Eilat|Eilat
Назарет|Nazareth|Nazareth|Nazareth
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
Поезда|Trains|Züge|Trains
Дороги|Roads|Strassen|Routes
Предупреждения|Alerts|Warnungen|Alertes
Горы|Mountains|Berge|Montagne
Важно|Important|Wichtig|Important
Поезда и транспорт|Trains and transport|Züge und Verkehr|Trains et transports
Предупреждения властей|Official alerts|Behördenwarnungen|Alertes officielles
Лавинная опасность 3+ (по кантонам, упрощённо)|Avalanche danger 3+ (by canton, simplified)|Lawinengefahr 3+ (nach Kantonen, vereinfacht)|Danger d'avalanche 3+ (par canton, simplifié)
Двумя пальцами — приблизить. Нажмите на значок, чтобы увидеть событие.|Pinch to zoom. Tap a marker to see the event.|Mit zwei Fingern zoomen. Auf ein Symbol tippen, um das Ereignis zu sehen.|Zoomez avec deux doigts. Touchez un repère pour voir l'événement.
нарушения в работе транспорта|transport disruptions|Störungen im Verkehr|perturbations des transports
затруднения на дорогах|road problems|Behinderungen auf den Strassen|difficultés sur les routes
предупреждения властей|official alerts|Behördenwarnungen|alertes officielles
лавинная опасность|avalanche danger|Lawinengefahr|danger d'avalanche
в Telegram|on Telegram|auf Telegram|sur Telegram
Открыть пост в Telegram ↗|Open the post on Telegram ↗|Post auf Telegram öffnen ↗|Ouvrir la publication sur Telegram ↗
Данные приходят из официальных источников с небольшой задержкой. Перед поездкой сверяйтесь с приложением SBB, а при тревоге следуйте указаниям властей.|Data comes from official sources with a short delay. Check the SBB app before you travel and follow the authorities' instructions in an emergency.|Die Daten stammen aus offiziellen Quellen mit kurzer Verzögerung. Vor der Reise die SBB-App prüfen und im Notfall den Anweisungen der Behörden folgen.|Les données proviennent de sources officielles avec un léger décalage. Vérifiez l'application CFF avant de partir et suivez les consignes des autorités en cas d'alerte.
Нарушения в движении поездов SBB, BLS и других перевозчиков, аварии и пробки на автобанах, лавинная опасность в горах и предупреждения властей.|Disruptions on SBB, BLS and other railways, crashes and jams on the motorways, avalanche danger in the mountains and official alerts.|Störungen bei SBB, BLS und anderen Bahnen, Unfälle und Staus auf den Autobahnen, Lawinengefahr in den Bergen und Behördenwarnungen.|Perturbations sur les CFF, le BLS et d'autres compagnies, accidents et bouchons sur les autoroutes, danger d'avalanche en montagne et alertes officielles.
Техническая неисправность|Technical fault|Technische Störung|Panne technique
Поезда опаздывают|Trains are delayed|Züge haben Verspätung|Les trains sont en retard
часть поездов отменят|some trains will be cancelled|einige Züge fallen aus|certains trains seront supprimés
Поездов меньше обычного|Fewer trains than usual|Weniger Züge als üblich|Moins de trains que d'habitude
Участок закрыт после аварии|Section closed after a crash|Abschnitt nach Unfall gesperrt|Tronçon fermé après un accident
Пробка|Traffic jam|Stau|Bouchon
много машин|heavy traffic|viel Verkehr|trafic dense
Движение по дороге ограничено|Traffic on the road is restricted|Verkehr auf der Strasse eingeschränkt|Circulation restreinte
возможны задержки|delays possible|Verzögerungen möglich|retards possibles
Вне лыжных трасс опасно|Dangerous off the ski runs|Abseits der Pisten gefährlich|Dangereux hors des pistes
Лавины|Avalanches|Lawinen|Avalanches
Вместо поездов ходят автобусы|Buses replace trains|Ersatzbusse statt Züge|Des bus remplacent les trains
Авария|Crash|Unfall|Accident
Без сбоев|Good service|Ohne Störungen|Service normal
Большой трафик|Heavy traffic|Starker Verkehr|Trafic dense
Вместо поездов автобусы|Rail replacement buses|Ersatzbusse|Bus de remplacement
Дорожные работы|Roadworks|Strassenarbeiten|Travaux
Есть сбои|Disruptions|Störungen|Perturbations
Задержки|Delays|Verspätungen|Retards
Закрыта (плановые работы)|Closed (planned works)|Gesperrt (geplante Arbeiten)|Fermée (travaux prévus)
Закрыта|Closed|Gesperrt|Fermée
Изменён интервал|Changed frequency|Geänderter Takt|Fréquence modifiée
Изменён маршрут|Diverted|Umgeleitet|Itinéraire modifié
Информация|Information|Information|Information
Мероприятие|Event|Veranstaltung|Événement
Не работают светофоры|Traffic lights out|Ampeln ausgefallen|Feux en panne
Не ходит на части линии|Part suspended|Teilweise eingestellt|Interrompu sur une partie de la ligne
Не ходит|Suspended|Eingestellt|Interrompu
Небольшие задержки|Minor delays|Leichte Verspätungen|Légers retards
Опасность на дороге|Hazard on the road|Gefahr auf der Strasse|Danger sur la route
Особый режим|Special service|Sonderbetrieb|Service spécial
Повреждение покрытия|Road surface damage|Fahrbahnschaden|Chaussée endommagée
Проблема с дорогой|Road problem|Strassenproblem|Problème de route
Происшествие|Incident|Vorfall|Incident
Прорыв водопровода|Burst water main|Wasserrohrbruch|Rupture de canalisation
Сбой|Disruption|Störung|Perturbation
Сильные задержки|Severe delays|Grosse Verspätungen|Retards importants
Сломанная машина|Broken-down vehicle|Pannenfahrzeug|Véhicule en panne
Сокращённое движение|Reduced service|Reduzierter Betrieb|Service réduit
Частично закрыта|Partly closed|Teilweise gesperrt|Partiellement fermée
дорога частично перекрыта|road partly closed|Strasse teilweise gesperrt|route partiellement fermée
забастовка|strike|Streik|grève
неисправность поезда|faulty train|defekter Zug|train en panne
нехватка персонала|staff shortage|Personalmangel|manque de personnel
плановые работы|planned works|geplante Arbeiten|travaux prévus
погода|weather|Wetter|météo
пожарная тревога|fire alert|Feueralarm|alerte incendie
последствия более раннего сбоя|knock-on from an earlier problem|Folgen einer früheren Störung|suite d'un incident antérieur
препятствие на путях|obstruction on the line|Hindernis auf den Gleisen|obstacle sur la voie
проблема с путями|track problem|Gleisproblem|problème de voie
проблема с электропитанием|power problem|Stromproblem|problème d'alimentation
происшествие с пассажиром|customer incident|Personenunfall|incident voyageur
работа полиции|police activity|Polizeieinsatz|intervention de police
сбой сигнализации|signal failure|Signalstörung|panne de signalisation
сужение полос|lane closures|Fahrstreifen gesperrt|voies réduites
Может подняться вода|Flooding possible|Hochwasser möglich|Inondation possible
может подняться вода|flooding possible|Hochwasser möglich|inondation possible
Наводнение ожидается|Flooding expected|Hochwasser erwartet|Inondation attendue
Серьёзная угроза жизни|Severe flood, danger to life|Schweres Hochwasser, Lebensgefahr|Inondation grave, danger de mort
трассы|motorways|Autobahnen|autoroutes
Трассы|Motorways|Autobahnen|Autoroutes
Метро, Elizabeth line, Overground|Tube, Elizabeth line, Overground|U-Bahn, Elizabeth line, Overground|Métro, Elizabeth line, Overground
Дороги Лондона|London roads|Strassen in London|Routes de Londres
Данные о трассах загружаются…|Motorway data is loading…|Autobahndaten werden geladen…|Données autoroutes en cours de chargement…
Погода|Weather|Wetter|Météo
Наводнения|Floods|Hochwasser|Inondations
Погодные предупреждения|Weather warnings|Wetterwarnungen|Alertes météo
Данные ЦГМ сейчас недоступны.|IMS data is not available right now.|IMS-Daten sind gerade nicht verfügbar.|Les données de l’IMS ne sont pas disponibles.
Трассы: ограничения|Motorways: restrictions|Autobahnen: Einschränkungen|Autoroutes : restrictions
Трассы: перекрыто|Motorways: closed|Autobahnen: gesperrt|Autoroutes : fermées
Наводнение|Flood|Hochwasser|Inondation
предупреждений Met Office нет|no Met Office warnings|keine Met-Office-Warnungen|aucune alerte du Met Office
предупреждений нет|no warnings|keine Warnungen|aucune alerte
Карта, железная дорога и лёгкое метро © OpenStreetMap · поезда live — данные Минтранса Израиля через Open Bus (Ха-Садна), задержка 1–2 мин · погода, море, воздух и UV — Open-Meteo · землетрясения — USGS · время шаббата рассчитано по закату (Open-Meteo) · новости — по источникам в каждой статье|Map, railway and light rail © OpenStreetMap · live trains: Israeli Ministry of Transport data via Open Bus (Hasadna), 1–2 min delay · weather, sea, air and UV: Open-Meteo · earthquakes: USGS · Shabbat times from sunset (Open-Meteo) · news: sources in each article|Karte, Bahn und Stadtbahn © OpenStreetMap · Live-Züge: Daten des israelischen Verkehrsministeriums über Open Bus (Hasadna), 1–2 Min. Verzögerung · Wetter, Meer, Luft und UV: Open-Meteo · Erdbeben: USGS · Schabbatzeiten nach Sonnenuntergang (Open-Meteo) · Nachrichten: Quellen in jedem Artikel|Carte, train et tramway © OpenStreetMap · trains en direct : données du ministère israélien des Transports via Open Bus (Hasadna), 1–2 min de retard · météo, mer, air et UV : Open-Meteo · séismes : USGS · horaires du Chabbat selon le coucher du soleil (Open-Meteo) · actualités : sources dans chaque article
Карта, железная дорога и лёгкое метро © OpenStreetMap · поезда live — данные Минтранса Израиля через Open Bus (Ха-Садна), задержка 1–2 мин · погода, море, воздух и UV — Open-Meteo · землетрясения — USGS · время шаббата рассчитано по закату (Open-Meteo) · события и новости — по источникам в каждой статье|Map, railway and light rail © OpenStreetMap · live trains: Israeli Ministry of Transport data via Open Bus (Hasadna), 1–2 min delay · weather, sea, air and UV: Open-Meteo · earthquakes: USGS · Shabbat times from sunset (Open-Meteo) · events and news: sources in each article|Karte, Bahn und Stadtbahn © OpenStreetMap · Live-Züge: Daten des israelischen Verkehrsministeriums über Open Bus (Hasadna), 1–2 Min. Verzögerung · Wetter, Meer, Luft und UV: Open-Meteo · Erdbeben: USGS · Schabbatzeiten nach Sonnenuntergang (Open-Meteo) · Nachrichten: Quellen in jedem Artikel|Carte, train et tramway © OpenStreetMap · trains en direct : données du ministère israélien des Transports via Open Bus (Hasadna), 1–2 min de retard · météo, mer, air et UV : Open-Meteo · séismes : USGS · horaires du Chabbat selon le coucher du soleil (Open-Meteo) · actualités : sources dans chaque article
Где может подняться вода|Where flooding is possible|Wo Hochwasser möglich ist|Où une inondation est possible
Лондон|London|London|Londres
Хитроу|Heathrow|Heathrow|Heathrow
Сити|City|City|City
Трамвай / автобус Ниццы live|Nice tram / bus live|Tram / Bus Nizza live|Tram / bus de Nice en direct
нет данных|no data|keine Daten|pas de données
загружаем погоду|loading the weather|Wetter wird geladen|chargement de la météo
Монако сейчас|Monaco now|Monaco jetzt|Monaco maintenant
Ницца сейчас|Nice now|Nizza jetzt|Nice maintenant
закат|sunset|Sonnenuntergang|coucher du soleil
UV-индекс|UV index|UV-Index|indice UV
Трамвай|Tram|Tram|Tram
Автобус|Bus|Bus|Bus
Читать|Read|Lesen|Lire
Карта не загрузилась.|The map didn't load.|Die Karte wurde nicht geladen.|La carte ne s'est pas chargée.
Монако-Вилль|Monaco-Ville|Monaco-Ville|Monaco-Ville
Ла-Кондамин|La Condamine|La Condamine|La Condamine
Монте-Карло|Monte-Carlo|Monte-Carlo|Monte-Carlo
Фонвьей|Fontvieille|Fontvieille|Fontvieille
Ларвотто|Larvotto|Larvotto|Larvotto
Монегетти|Moneghetti|Moneghetti|Moneghetti
Сен-Мишель|Saint-Michel|Saint-Michel|Saint-Michel
Порт Эркюль|Port Hercule|Port Hercule|Port Hercule
Старая Ницца|Old Nice|Altstadt Nizza|Vieux-Nice
Порт Лимпиа|Port Lympia|Port Lympia|Port Lympia
Английская наб.|Promenade des Anglais|Promenade des Anglais|Promenade des Anglais
пл. Массена|Place Masséna|Place Masséna|Place Masséna
Симье|Cimiez|Cimiez|Cimiez
Либерасьон|Libération|Libération|Libération
Мон-Борон|Mont Boron|Mont Boron|Mont Boron
Ближайшие события|Coming up|Demnächst|Prochainement
Фото:|Photo:|Foto:|Photo :
дождь|rain|Regen|pluie
ветер|wind|Wind|vent
снег|snow|Schnee|neige
гололёд|ice|Glätte|verglas
грозы|thunderstorms|Gewitter|orages
туман|fog|Nebel|brouillard
жара|heat|Hitze|chaleur
молнии|lightning|Blitze|éclairs
Ne Alpy — новости Швейцарии на русском|Ne Alpy — news from Switzerland|Ne Alpy — News aus der Schweiz|Ne Alpy — l'actualité de la Suisse
Ne Mayfair — новости Великобритании на русском|Ne Mayfair — UK news in Russian|Ne Mayfair — News aus Grossbritannien auf Russisch|Ne Mayfair — l'actualité du Royaume-Uni en russe
Ne Lazurka — новости Монако и Ниццы на русском|Ne Lazurka — news from Monaco and Nice|Ne Lazurka — News aus Monaco und Nizza|Ne Lazurka — l'actualité de Monaco et Nice
Ne Shabbat — новости Израиля на русском|Ne Shabbat — news from Israel|Ne Shabbat — News aus Israel|Ne Shabbat — l'actualité d'Israël
Ne Kaputt — новости Германии на русском|Ne Kaputt — news from Germany|Ne Kaputt — News aus Deutschland|Ne Kaputt — l'actualité de l'Allemagne
Ne Habibi — новости ОАЭ на русском|Ne Habibi — news from the UAE|Ne Habibi — News aus den VAE|Ne Habibi — l'actualité de Dubaï et des EAU
Новости ОАЭ на русском|News from the UAE|News aus den VAE|L'actualité de Dubaï et des EAU
Дубай и ОАЭ на русском.|Dubai and the UAE in Russian.|Dubai und die VAE auf Russisch.|Dubaï et les EAU en russe.
Ne Provence — новости Франции на русском|Ne Provence — news from France|Ne Provence — News aus Frankreich|Ne Provence — l'actualité de la France
Новости Швейцарии на русском|News from Switzerland|News aus der Schweiz|L'actualité de la Suisse
Новости Великобритании на русском|UK news in Russian|News aus Grossbritannien auf Russisch|L'actualité du Royaume-Uni en russe
Новости Монако и Ниццы на русском|News from Monaco and Nice|News aus Monaco und Nizza|L'actualité de Monaco et Nice
Новости Израиля на русском|News from Israel|News aus Israel|L'actualité d'Israël
Главные события страны, важные изменения и повседневная жизнь — в одном русскоязычном приложении.|The country's main stories, important changes and everyday life, all in one app.|Die wichtigsten Ereignisse, Änderungen und der Alltag des Landes in einer App.|Les grands événements du pays, les changements importants et la vie quotidienne, dans une seule application.
Glob — русскоязычные новости там, где вы живёте|Glob — news where you live|Glob — News dort, wo Sie leben|Glob — l'actualité là où vous vivez
Движ — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy|Dvizh — ehoschweiz · Ne Alpy
пишем своими словами, со ссылкой на источник|written in our own words, with a link to the source|in eigenen Worten, mit Link zur Quelle|rédigé avec nos mots, avec un lien vers la source
Перевод скоро|Translation coming soon|Übersetzung folgt|Traduction bientôt
на русском|in Russian|auf Russisch|en russe
Интерфейс переведён, часть новостей ещё на русском|Interface translated; some stories are still in Russian|Oberfläche übersetzt, manche Meldungen noch auf Russisch|Interface traduite ; certains articles sont encore en russe`;
const CITY=`Дубай|Dubai|Dubai|Dubaï
Абу-Даби|Abu Dhabi|Abu Dhabi|Abou Dabi
Шарджа|Sharjah|Schardscha|Charjah
Аджман|Ajman|Adschman|Ajman
Рас-эль-Хайма|Ras Al Khaimah|Ras al-Chaima|Ras el Khaïmah
Фуджейра|Fujairah|Fudschaira|Fujaïrah
Умм-эль-Кайвайн|Umm Al Quwain|Umm al-Qaiwain|Oumm al Qaïwaïn
Эль-Айн|Al Ain|Al Ain|Al-Aïn
Дубай Марина|Dubai Marina|Dubai Marina|Dubai Marina
Пальма Джумейра|Palm Jumeirah|Palm Jumeirah|Palm Jumeirah
Даунтаун Дубай|Downtown Dubai|Downtown Dubai|Downtown Dubaï
Цюрих|Zurich|Zürich|Zurich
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
 [/^Все новости (.+)$/,m=>({en:'All news: ',de:'Alle News: ',fr:'Toute l\'actualité : '}[lang])+tr({'Швейцарии':'Швейцария','Великобритании':'Великобритания','Монако и Ниццы':'Монако и Ницца','Израиля':'Израиль'}[m[1]]||m[1])],
 [/^← Все новости (.+)$/,m=>'← '+tr('Все новости '+m[1])],
 [/^← (.+)$/,m=>'← '+tr(m[1])],
 [/^обновлено в (\d\d:\d\d)$/,m=>({en:'updated at ',de:'aktualisiert um ',fr:'mis à jour à '}[lang])+m[1]],
 [/^сегодня, обновлено в (\d\d:\d\d)$/,m=>({en:'today, updated at ',de:'heute, aktualisiert um ',fr:'aujourd\'hui, mis à jour à '}[lang])+m[1]],
 [/^(сегодня|вчера)$/,m=>({сегодня:{en:'today',de:'heute',fr:'aujourd\'hui'},вчера:{en:'yesterday',de:'gestern',fr:'hier'}}[m[1]][lang])],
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
 [/^(\d+) нарушени[еяй]+ в работе транспорта$/,m=>m[1]+({en:' transport disruptions',de:' Störungen im Verkehr',fr:' perturbations des transports'}[lang])],
 [/^(\d+) затруднени[еяй]+ на дорогах( Лондона)?$/,m=>m[1]+({en:' road problems',de:' Behinderungen auf den Strassen',fr:' difficultés sur les routes'}[lang])+(m[2]?({en:' in London',de:' in London',fr:' à Londres'}[lang]):'')],
 [/^(\d+) предупреждени[еяй]+ властей$/,m=>m[1]+({en:' official alerts',de:' Behördenwarnungen',fr:' alertes officielles'}[lang])],
 [/^(\d+) лини[яий]+ метро с нарушениями в работе$/,m=>m[1]+({en:' Tube lines disrupted',de:' U-Bahn-Linien mit Störungen',fr:' lignes de métro perturbées'}[lang])],
 [/^в (\d+) район(е|ах) может подняться вода$/,m=>({en:`flooding possible in ${m[1]} areas`,de:`in ${m[1]} Gebieten Hochwasser möglich`,fr:`inondation possible dans ${m[1]} zones`}[lang])],
 [/^(\d+) предупреждени[еяй]+ Met Office$/,m=>m[1]+({en:' Met Office warnings',de:' Met-Office-Warnungen',fr:' alertes du Met Office'}[lang])],
 [/^(Жёлтое|Оранжевое|Красное) предупреждение: (.+?)( — (\d+) регион(а|ов)?)?$/,m=>{const c={Жёлтое:{en:'Yellow',de:'Gelbe',fr:'Vigilance jaune'},Оранжевое:{en:'Amber',de:'Orange',fr:'Vigilance orange'},Красное:{en:'Red',de:'Rote',fr:'Vigilance rouge'}}[m[1]][lang];const k=m[2].split(', ').map(x=>D[x]||x).join(', ');return (lang==='en'?`${c} warning: ${k}`:lang==='de'?`${c} Warnung: ${k}`:`${c} : ${k}`)+(m[4]?({en:` — ${m[4]} regions`,de:` — ${m[4]} Regionen`,fr:` — ${m[4]} régions`}[lang]):'')}],
 [/^серьёзных предупреждений нет, (.+)$/,m=>({en:'no serious warnings, ',de:'keine ernsten Warnungen, ',fr:'pas d\'alerte grave, '}[lang])+tr(m[1])],
 [/^Обновлено в (\d\d:\d\d)$/,m=>({en:'Updated at ',de:'Aktualisiert um ',fr:'Mis à jour à '}[lang])+m[1]],
 [/^каждые (\d+) минут$/,m=>({en:`every ${m[1]} minutes`,de:`alle ${m[1]} Minuten`,fr:`toutes les ${m[1]} minutes`}[lang])],
 [/^обновляется каждые (\d+) минут$/,m=>({en:`updated every ${m[1]} minutes`,de:`alle ${m[1]} Minuten aktualisiert`,fr:`mis à jour toutes les ${m[1]} minutes`}[lang])],
 [/^до (\d\d:\d\d)$/,m=>({en:'until ',de:'bis ',fr:'jusqu\'à '}[lang])+m[1]],
 [/^Ещё (\d+) (.+?)( —)?$/,m=>({en:`${m[1]} more`,de:`${m[1]} weitere`,fr:`${m[1]} de plus`}[lang])+(m[3]||'')],
 [/^Лавинная опасность (\d) из 5$/,m=>({en:`Avalanche danger ${m[1]} of 5`,de:`Lawinengefahr ${m[1]} von 5`,fr:`Danger d'avalanche ${m[1]} sur 5`}[lang])],
 [/^(.+) – км ([\d.]+), на (.+)$/,m=>`${m[1]} – km ${m[2]}, `+({en:'towards ',de:'Richtung ',fr:'direction '}[lang])+m[3]],
 [/^(.+), на (.+)$/,m=>/[А-Яа-яЁё]/.test(m[1])?null:m[1]+', '+({en:'towards ',de:'Richtung ',fr:'direction '}[lang])+m[2]],
 [/^Источники: (.+)$/,m=>({en:'Sources: ',de:'Quellen: ',fr:'Sources : '}[lang])+m[1]],
 [/^(.+?) и ещё (\d+) кантон(а|ов)?$/,m=>m[1]+({en:` and ${m[2]} more cantons`,de:` und ${m[2]} weitere Kantone`,fr:` et ${m[2]} autres cantons`}[lang])],
 [/^воздух \(AQI\) — (.+)$/,m=>({en:'air (AQI) — ',de:'Luft (AQI) — ',fr:'air (AQI) — '}[lang])+({отличный:{en:'excellent',de:'sehr gut',fr:'excellent'},хороший:{en:'good',de:'gut',fr:'bon'},средний:{en:'moderate',de:'mässig',fr:'moyen'},плохой:{en:'poor',de:'schlecht',fr:'mauvais'},'очень плохой':{en:'very poor',de:'sehr schlecht',fr:'très mauvais'}}[m[1]]||{})[lang]||m[1]],
 [/^(\d+–\d+) ([а-я]+)$/,m=>{const d=m[1].split('–');return d[0]+'–'+date(d[1],m[2])}],
 [/^Карта © OpenStreetMap · (.+)$/,()=>({en:'Map © OpenStreetMap · Nice transport: Lignes d\'Azur (open data, every 20 s) · weather, sea, air and UV: Open-Meteo · events: sources in each article',de:'Karte © OpenStreetMap · Verkehr Nizza: Lignes d\'Azur (offene Daten, alle 20 s) · Wetter, Meer, Luft und UV: Open-Meteo · Events: Quellen in jedem Artikel',fr:'Carte © OpenStreetMap · transports de Nice : Lignes d\'Azur (données ouvertes, toutes les 20 s) · météo, mer, air et UV : Open-Meteo · événements : sources dans chaque article'}[lang])],
 [/^(.+)( — )(.+)$/,m=>{const a=tr(m[1]),b=tr(m[3]);return a!==m[1]||b!==m[3]?a+m[2]+b:null}],
];
function num(n,thous){return thous?n+({en:'k',de:' Tsd.',fr:' k'}[lang]):n}
function dateObj(d,mo){let i=MONTHS.ru.indexOf(mo);if(i<0)i=MSHORT.indexOf(mo);if(i<0&&MSH2[mo]!=null)i=MSH2[mo];if(i<0)return null;const now=new Date(),y=now.getFullYear(),dt=new Date(y,i,+d);if(dt-now>200*864e5)dt.setFullYear(y-1);if(now-dt>200*864e5)dt.setFullYear(y+1);return dt}
function date(d,mo){const dt=dateObj(d,mo);if(!dt)return d+' '+mo;const short=(MSHORT.includes(mo)||MSH2[mo]!=null)&&!MONTHS.ru.includes(mo);return dt.toLocaleDateString(LOC,{day:'numeric',month:short?'short':'long'})}
/* translate one string: exact phrase, else each « · » part, else patterns */
function tr(s){if(lang==='ru'||s==null)return s;const orig=s;s=String(s).replace(/\u00a0/g,' ');const t=s.trim();if(!t||!/[А-Яа-яЁё]/.test(t))return s;
 if(D[t]!=null)return s.replace(t,D[t]);
 if(t.includes(' · ')){const parts=t.split(' · ').map(x=>String(tr(x)).replace(/\u00a0/g,' '));const j=parts.join(' · ');if(j!==t)return s.replace(t,j)}
 if(t.startsWith('· ')){const r=tr(t.slice(2));if(r!==t.slice(2))return s.replace(t,'· '+r)}
 if(t.startsWith(', ')){const r=tr(t.slice(2));if(r!==t.slice(2))return s.replace(t,', '+r)}
 for(const [re,f] of PAT){const m=t.match(re);if(m){const r=f(m);if(r!=null&&r!==t)return s.replace(t,r)}}
  // last try: sentence by sentence, then comma by comma; only if every part got translated
 for(const sep of ['. ',', ']){if(!t.includes(sep))continue;const parts=t.replace(/\.$/,'').split(sep);const tp=parts.map(x=>{const y=tr(x);return y});
  if(tp.every((y,i)=>y!==parts[i]||!/[А-Яа-яЁё]/.test(parts[i]))){let j=tp.join(sep);if(sep==='. '){j=j.split('. ').map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join('. ')}if(/\.$/.test(t))j+='.';return s.replace(t,j)}}
 return orig}
/* walk the page: text nodes and a few attributes. The news texts themselves (headlines, bodies) are not touched here */
const SKIP='.body,.rt,.rs,.st,.ltt,.lb,.ah,.tt:not(.tnote .tt),script,style,.lmap .leaflet-tile-pane';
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
 title(s){return tr(s)},walk,add(map){if(lang!=='ru')for(const k in map)if(D[k]==null)D[k]=map[k]}};
})();
