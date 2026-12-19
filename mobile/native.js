/* Glob native shell. Runs before i18n.js and app.js inside the iOS/Android app.
   The interface, the globe, maps, logos and clips are packed into the app; news, translations,
   rubric data and news photos change all the time, so they load from the live site. */
(function () {
  var REMOTE = 'https://david030309-gif.github.io/ne-world/';
  window.NW_NATIVE = true; window.NW_REMOTE = REMOTE;
  var DYN = /^(?:\.\/)?(?:data\/|i18n\/[a-z]+\/|map\/(?:uk-live|il-rail|nice-transit)\.json|(?:lazurka|shabbat|habibi|hidden|posts|cats)\.json|img\/(?!earth\/)|eho\/)/;
  function fix(u) {
    if (typeof u !== 'string' || !u || /^[a-z][a-z0-9+.-]*:/i.test(u) || u.slice(0, 2) === '//' || u[0] === '#') return u;
    return DYN.test(u) ? REMOTE + u.replace(/^\.\//, '') : u;
  }
  window.NW_FIX = fix;
  var of = window.fetch.bind(window);
  window.fetch = function (i, o) { return of(typeof i === 'string' ? fix(i) : i, o); };
  // images and inline backgrounds come from HTML templates: point relative news-photo paths at the site
  var ATTR = ['src', 'data-f', 'poster'];
  function fixEl(el) {
    if (!el.getAttribute) return;
    for (var k = 0; k < ATTR.length; k++) { var v = el.getAttribute(ATTR[k]); if (v) { var f = fix(v); if (f !== v) el.setAttribute(ATTR[k], f); } }
    var ss = el.getAttribute('srcset'); if (ss) { var n = ss.replace(/(^|,\s*)([^\s,]+)/g, function (m, a, u) { return a + fix(u); }); if (n !== ss) el.setAttribute('srcset', n); }
    var s = el.getAttribute('style');
    if (s && s.indexOf('url(') > -1) { var t = s.replace(/url\((['"]?)([^'")]+)\1\)/g, function (m, q, u) { return 'url(' + q + fix(u) + q + ')'; }); if (t !== s) el.setAttribute('style', t); }
  }
  function walk(n) { if (n.nodeType !== 1) return; fixEl(n); if (n.querySelectorAll) { var l = n.querySelectorAll('[src],[srcset],[style],[poster],[data-f]'); for (var i = 0; i < l.length; i++) fixEl(l[i]); } }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'attributes') fixEl(m.target); else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); }
  // 'style' is not watched for changes (maps and animations change it many times a second); new elements are still fixed in walk()
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'srcset', 'poster', 'data-f'] });
  // Android back button follows the app's own history; on the globe it leaves the app
  document.addEventListener('DOMContentLoaded', function () {
    var C = window.Capacitor, P = C && C.Plugins;
    if (P && P.App) P.App.addListener('backButton', function (e) {
      if (e && e.canGoBack && location.hash && location.hash !== '#globe') history.back(); else P.App.exitApp();
    });
    if (P && P.StatusBar) {
      try { P.StatusBar.setOverlaysWebView({ overlay: true }); } catch (x) {}
      // status bar text follows the app's own theme: dark text on the light theme, white on dark pages and maps
      var H = document.documentElement, last = '';
      var sync = function () { var st = H.classList.contains('lt') && !H.classList.contains('onmap') ? 'LIGHT' : 'DARK'; if (st !== last) { last = st; try { P.StatusBar.setStyle({ style: st }); } catch (x) {} } };
      new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ['class'] }); sync();
    }
  });
})();
