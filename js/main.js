/* Ombra — all the behaviour of the page. No framework, no build step.
   Everything you are likely to change lives in js/config.js and js/menu.js. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var ORDER = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  /* ---------- language ---------- */
  var LANGS = Object.keys(I18N);
  var lang = pickLang();
  function pickLang() {
    try {
      var saved = localStorage.getItem('ombra.lang');
      if (saved && I18N[saved]) return saved;
    } catch (e) { /* storage can be switched off; the page still works */ }
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (nav === 'uk' || nav === 'ru') return 'uk';   /* a Ukrainian reader is better served by uk than by en */
    return I18N[nav] ? nav : 'en';
  }
  function t(path) {
    return path.split('.').reduce(function (o, k) { return o && o[k]; }, I18N[lang]);
  }
  function money(n) {
    try {
      return new Intl.NumberFormat(CFG.locale[lang], {
        style: 'currency', currency: CFG.currency, maximumFractionDigits: 0
      }).format(n);
    } catch (e) { return n + ' ' + CFG.currency; }
  }

  /* ---------- theme ---------- */
  function themeNow() {
    try {
      var v = localStorage.getItem('ombra.theme');
      if (v === 'dark' || v === 'light') return v;
    } catch (e) { }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem('ombra.theme', mode); } catch (e) { }
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#110f0e' : '#f7f3ec');
  }

  /* ---------- opening hours ---------- */
  function minutes(hhmm) {
    var p = hhmm.split(':');
    return (+p[0]) * 60 + (+p[1]);
  }
  function openState(now) {
    var key = DAYS[now.getDay()];
    var h = CFG.hours[key];
    var mins = now.getHours() * 60 + now.getMinutes();
    if (h && mins >= minutes(h[0]) && mins < minutes(h[1])) {
      return { open: true, until: h[1], left: minutes(h[1]) - mins };
    }
    /* Not open — look forward for the next day that is, today included. */
    for (var i = 0; i < 8; i++) {
      var d = new Date(now.getTime() + i * 86400000);
      var k = DAYS[d.getDay()];
      var hh = CFG.hours[k];
      if (!hh) continue;
      if (i === 0 && mins >= minutes(hh[0])) continue;   /* today, but already past closing */
      var label = i === 0 ? t('open.today') : (i === 1 ? t('open.tomorrow') : t('place.days.' + k).toLowerCase());
      return { open: false, day: label, at: hh[0] };
    }
    return { open: false };
  }
  function leftText(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return (h ? h + ' ' + ({ en: 'h', pl: 'godz.', uk: 'год' })[lang] + ' ' : '') + m + ' ' + ({ en: 'min', pl: 'min', uk: 'хв' })[lang];
  }
  function drawStatus() {
    var box = $('#status');
    var s = openState(new Date());
    var txt;
    if (s.open) {
      txt = t('open.now') + ' · ' + (s.left <= 60
        ? t('open.closing').replace('{left}', leftText(s.left))
        : t('open.until').replace('{time}', s.until));
    } else if (s.day) {
      txt = t('open.shut') + ' · ' + t('open.opens').replace('{day}', s.day).replace('{time}', s.at);
    } else {
      txt = t('open.shut');
    }
    box.innerHTML = '<span class="dot' + (s.open ? '' : ' off') + '"></span>' + txt;
    box.hidden = false;
  }

  /* ---------- the parts of the page that are built from data ---------- */
  function drawStrip() {
    var items = MENU.reduce(function (n, c) { return n + c.items.length; }, 0);
    var rows = [
      [items, t('facts.items')],
      [MENU.length, t('facts.cats')],
      [PLACE.seats, t('facts.seats')],
      [PLACE.roastKg + ' ' + t('facts.kg'), t('facts.roast')]
    ];
    $('#strip').innerHTML = rows.map(function (r) {
      return '<div class="fact reveal"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>';
    }).join('');
  }

  var openCat = MENU[0].id;
  function drawMenu() {
    $('#tabs').innerHTML = MENU.map(function (c) {
      return '<button class="tab' + (c.id === openCat ? ' on' : '') + '" role="tab" data-cat="' + c.id + '">' + c.t[lang] + '</button>';
    }).join('');
    var c = MENU.filter(function (x) { return x.id === openCat; })[0];
    $('#menu-body').innerHTML =
      '<div class="cat">' +
        '<div class="cat-art reveal">' +
          '<figure class="fig"><img src="' + c.photo + '" alt="" loading="lazy" decoding="async"></figure>' +
          '<p class="cat-note">' + c.note[lang] + '</p>' +
        '</div>' +
        '<div class="list reveal">' +
          c.items.map(function (i) {
            return '<div class="item">' +
              '<div><h3>' + i.t[lang] + (i.veg ? '<span class="veg">' + t('menu.veg') + '</span>' : '') + '</h3>' +
              '<p>' + i.d[lang] + '</p></div>' +
              '<div class="price">' + money(i.price) + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    watchReveal();
  }

  function drawHours() {
    var today = DAYS[new Date().getDay()];
    $('#hours').innerHTML = '<tbody>' + ORDER.map(function (k) {
      var h = CFG.hours[k];
      return '<tr' + (k === today ? ' class="now"' : '') + '><td>' + t('place.days.' + k) + '</td>' +
             '<td>' + (h ? h[0] + ' — ' + h[1] : t('place.closed')) + '</td></tr>';
    }).join('') + '</tbody>';
  }

  function drawPlace() {
    $('#addr').textContent = CFG.address[lang];
    $('#map-link').href = CFG.mapUrl;
    var tel = $('#tel-link');
    tel.href = 'tel:' + CFG.phone.replace(/[^+\d]/g, '');
    tel.textContent = CFG.phone;
  }

  var ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>',
    facebook: '<path d="M14 8.5h2.2V5.6h-2.4c-2.3 0-3.6 1.4-3.6 3.6v1.6H8.2v2.9h2v6.7h3v-6.7h2.3l.4-2.9h-2.7V9.4c0-.6.3-.9.8-.9z" fill="currentColor"/>',
    tiktok: '<path d="M14.4 3.2h2.7c.2 1.9 1.3 3.2 3.1 3.4v2.7c-1.2 0-2.3-.4-3.1-1v5.6c0 3.1-2.3 5.1-5 5.1a5 5 0 1 1 .9-9.9v2.9a2.2 2.2 0 1 0 1.4 2V3.2z" fill="currentColor"/>'
  };
  function drawSocial() {
    var out = '';
    Object.keys(CFG.social).forEach(function (k) {
      if (!CFG.social[k]) return;
      out += '<a href="' + CFG.social[k] + '" target="_blank" rel="noopener" aria-label="' + k + '">' +
             '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + '</svg></a>';
    });
    $('#soc').innerHTML = out;
  }

  /* ---------- booking form ---------- */
  function applyText() {
    document.documentElement.lang = lang;
    $$('[data-t]').forEach(function (el) {
      var v = t(el.dataset.t);
      if (v != null) el.textContent = v;
    });
    $$('[data-t-html]').forEach(function (el) {
      var v = t(el.dataset.tHtml);
      if (v != null) el.innerHTML = v;
    });
    $('#lang-now').textContent = lang.toUpperCase();
    $('#hero-img').alt = CFG.name + ' — ' + t('hero.kicker');
  }

  function redraw() {
    applyText(); drawStatus(); drawStrip(); drawMenu();
    drawHours(); drawPlace();
    try { localStorage.setItem('ombra.lang', lang); } catch (e) { }
  }

  /* ---------- reveal on scroll ---------- */
  var obs = null;
  function watchReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!obs) {
      obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    }
    $$('.reveal:not(.in)').forEach(function (el) { obs.observe(el); });
  }

  /* ---------- start ---------- */
  function boot() {
    setTheme(themeNow());
    redraw();
    watchReveal();
    $('#year').textContent = new Date().getFullYear();
    drawSocial();

    $('#theme-b').onclick = function () {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    };

    /* language menu */
    var m = $('#lang-m'), b = $('#lang-b');
    m.innerHTML = LANGS.map(function (l) {
      return '<button data-l="' + l + '"' + (l === lang ? ' class="on"' : '') + '>' + I18N[l].langName + '</button>';
    }).join('');
    b.onclick = function (e) {
      e.stopPropagation();
      m.hidden = !m.hidden;
      b.setAttribute('aria-expanded', String(!m.hidden));
    };
    m.onclick = function (e) {
      var el = e.target.closest('button[data-l]');
      if (!el) return;
      lang = el.dataset.l;
      m.hidden = true; b.setAttribute('aria-expanded', 'false');
      $$('button[data-l]', m).forEach(function (x) { x.classList.toggle('on', x.dataset.l === lang); });
      redraw(); watchReveal();
    };
    document.addEventListener('click', function () {
      if (!m.hidden) { m.hidden = true; b.setAttribute('aria-expanded', 'false'); }
    });

    /* menu tabs */
    $('#tabs').addEventListener('click', function (e) {
      var el = e.target.closest('.tab');
      if (!el || el.dataset.cat === openCat) return;
      openCat = el.dataset.cat;
      drawMenu();
    });

    /* burger */
    var nav = $('#nav'), bg = $('#burger');
    bg.onclick = function () {
      var open = nav.classList.toggle('open');
      bg.setAttribute('aria-expanded', String(open));
    };
    nav.addEventListener('click', function () { nav.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); });

    /* the bar shrinks, and the current section is marked in it */
    var secs = ['menu', 'place'].map(function (id) { return document.getElementById(id); });
    var onScroll = function () {
      $('#bar').classList.toggle('small', window.scrollY > 40);
      var y = window.scrollY + 140, cur = '';
      secs.forEach(function (s) { if (s && s.offsetTop <= y) cur = s.id; });
      $$('.nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* the "open now" line is worked out from the clock, so keep it honest */
    setInterval(drawStatus, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
