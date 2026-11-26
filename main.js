(function () {
  'use strict';
  var GALLERY = [{"src": "assets/foto/baloni-kucica.webp", "alt": "Dečak među balonima u providnoj kućici", "w": 960, "h": 640, "ratio": "960 / 640"}, {"src": "assets/foto/beba-loptice.webp", "alt": "Beba puzi kroz bazen sa lopticama", "w": 640, "h": 960, "ratio": "640 / 960"}, {"src": "assets/foto/devojcica-bojice.webp", "alt": "Devojčica uzima bojice sa stola za crtanje", "w": 960, "h": 640, "ratio": "960 / 640"}, {"src": "assets/foto/devojcica-stafelaj.webp", "alt": "Devojčica crta na štafelaju", "w": 960, "h": 640, "ratio": "3 / 4"}, {"src": "assets/foto/bojice.webp", "alt": "Drveni stalak sa bojicama i rolnom papira za bojenje", "w": 640, "h": 960, "ratio": "640 / 960"}, {"src": "assets/foto/decak-loptice.webp", "alt": "Dečak leži u bazenu sa lopticama", "w": 960, "h": 640, "ratio": "960 / 640"}, {"src": "assets/foto/kravica.webp", "alt": "Dečak jaše igračku kravicu", "w": 640, "h": 960, "ratio": "640 / 960"}, {"src": "assets/foto/tabla-kucica.webp", "alt": "Dečak crta kućicu kredom na tabli", "w": 960, "h": 640, "ratio": "960 / 640"}];
  var GAL_NARROW = [[{"i": 0, "ratio": "960 / 640"}, {"i": 1, "ratio": "640 / 960"}, {"i": 3, "ratio": "3 / 4"}, {"i": 2, "ratio": "960 / 640"}], [{"i": 4, "ratio": "640 / 960"}, {"i": 5, "ratio": "960 / 640"}, {"i": 6, "ratio": "640 / 960"}, {"i": 7, "ratio": "2 / 1"}]];
  var EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqFull = window.matchMedia('(min-width: 1024px)');
  var mqWide = window.matchMedia('(min-width: 769px)');
  var onMq = function (mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else mq.addListener(fn); };

  /* ---------- mobilni meni ---------- */
  var header = document.querySelector('header');
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-menu]');
  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Zatvori meni' : 'Otvori meni');
    var bars = toggle.querySelectorAll('span');
    if (bars[0]) bars[0].style.transform = open ? 'translateY(4.5px) rotate(45deg)' : 'none';
    if (bars[1]) bars[1].style.transform = open ? 'translateY(-4.5px) rotate(-45deg)' : 'none';
    if (open && !reduce && menu && menu.animate) {
      menu.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 400, easing: EASE });
      Array.prototype.forEach.call(menu.querySelectorAll('nav a'), function (a, i) {
        a.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, delay: 80 + i * 50, easing: EASE, fill: 'backwards' });
      });
    }
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(!header.classList.contains('menu-open')); });
  if (menu) Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  onMq(mqFull, function () { if (mqFull.matches) setMenu(false); });

  /* ---------- animacije pojavljivanja ---------- */
  function play(el, type, delay) {
    if (!el.animate) { el.style.opacity = ''; return; }
    var kf, dur = 1100;
    if (type === 'line') { kf = [{ opacity: 1, transform: 'translateY(108%)' }, { opacity: 1, transform: 'translateY(0)' }]; dur = 1300; }
    else if (type === 'mask') { kf = [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'translateY(0)' }]; dur = 1300; }
    else if (type === 'img') {
      kf = [{ opacity: 0 }, { opacity: 1 }]; dur = 1400;
      var im = el.querySelector('img');
      if (im) im.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 900, delay: delay, easing: EASE, fill: 'backwards' });
    }
    else if (type === 'fade') { kf = [{ opacity: 0 }, { opacity: 1 }]; dur = 900; }
    else if (type === 'draw') { kf = [{ opacity: 1, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)' }]; dur = 1000; }
    else if (type === 'frame') { kf = [{ opacity: 0, transform: 'translate(-16px, -16px)' }, { opacity: 1, transform: 'translate(0, 0)' }]; dur = 1400; }
    else if (type === 'rise') { kf = [{ opacity: 0, transform: 'translateY(48px)' }, { opacity: 1, transform: 'translateY(0)' }]; dur = 1600; }
    else { kf = [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }]; }
    el.animate(kf, { duration: Math.round(dur * 0.55), delay: delay, easing: EASE, fill: 'backwards' });
    el.style.opacity = '';
    Array.prototype.forEach.call(el.querySelectorAll('[data-line]'), function (l) {
      l.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 750, delay: delay + 60, easing: EASE, fill: 'backwards' });
      l.style.transform = '';
    });
  }
  if (!reduce && 'IntersectionObserver' in window && document.body.animate) {
    var vh = window.innerHeight;
    var els = Array.prototype.filter.call(document.querySelectorAll('[data-reveal]'), function (el) {
      return el.getBoundingClientRect().top > vh; // ono sto je vec na ekranu ostaje vidljivo odmah
    });
    els.forEach(function (el) {
      el.style.opacity = '0';
      Array.prototype.forEach.call(el.querySelectorAll('[data-line]'), function (l) { l.style.transform = 'scaleX(0)'; });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left); })
        .forEach(function (en, i) { io.unobserve(en.target); play(en.target, en.target.dataset.reveal || 'up', i * 50); });
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
    els.forEach(function (el) { io.observe(el); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-float]'), function (el, i) {
      el.animate([{ transform: 'translateY(0) rotate(-2deg)' }, { transform: 'translateY(-12px) rotate(2deg)' }, { transform: 'translateY(0) rotate(-2deg)' }],
        { duration: 6800 + i * 1200, iterations: Infinity, easing: 'ease-in-out' });
    });
  }

  /* ---------- video ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('video[data-autoplay]'), function (v) {
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    var tryPlay = function (n) {
      if (!v._vis || !v.paused) return;
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () { if (n < 5) setTimeout(function () { tryPlay(n + 1); }, 300); });
    };
    v.addEventListener('ended', function () { v.currentTime = 0; tryPlay(0); });
    ['loadeddata', 'canplay'].forEach(function (ev) { v.addEventListener(ev, function () { tryPlay(0); }); });
    if (reduce || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        v._vis = en.isIntersecting;
        if (en.isIntersecting) { if (v.preload !== 'auto') v.preload = 'auto'; tryPlay(0); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.2, rootMargin: '150px 0px' }).observe(v);
  });

  /* ---------- galerija: 2 kolone na telefonu ---------- */
  var galBtns = {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-gal] [data-i]'), function (b) { galBtns[b.getAttribute('data-i')] = b; });
  var galWrap = document.querySelector('[data-gal]');
  var galCols = galWrap ? Array.prototype.slice.call(galWrap.children) : [];
  var wideLayout = galCols.map(function (c) { return Array.prototype.slice.call(c.children); });
  function layoutGallery() {
    if (!galWrap) return;
    var narrow = !mqWide.matches;
    galCols.forEach(function (c) { while (c.firstChild) c.removeChild(c.firstChild); });
    if (narrow) {
      GAL_NARROW.forEach(function (col, ci) {
        col.forEach(function (g) {
          var b = galBtns[g.i]; galCols[ci].appendChild(b);
          var im = b.querySelector('img'); if (im) im.style.aspectRatio = g.ratio;
        });
      });
      for (var k = GAL_NARROW.length; k < galCols.length; k++) galCols[k].style.display = 'none';
    } else {
      wideLayout.forEach(function (list, ci) {
        galCols[ci].style.display = '';
        list.forEach(function (b) {
          galCols[ci].appendChild(b);
          var g = GALLERY[+b.getAttribute('data-i')]; var im = b.querySelector('img'); if (im && g) im.style.aspectRatio = g.ratio;
        });
      });
    }
  }
  if (galWrap && !mqWide.matches) layoutGallery();
  onMq(mqWide, layoutGallery);

  /* ---------- lightbox ---------- */
  var lb = null, lbIndex = 0, lastFocus = null;
  function btnStyle() { return 'width: 48px; height: 48px; border-radius: 50%; border: 1px solid #6B655E; background: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: border-color 0.3s;'; }
  function svg(path) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FAF8F4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"></path></svg>'; }
  function showLb(i) {
    lbIndex = (i + GALLERY.length) % GALLERY.length;
    var g = GALLERY[lbIndex];
    var box = lb.querySelector('[data-lb-img]');
    box.innerHTML = '';
    var im = document.createElement('img');
    im.src = g.src; im.alt = g.alt; im.width = g.w; im.height = g.h; im.decoding = 'async';
    im.style.cssText = 'max-width: min(100%, 1100px); max-height: 100%; object-fit: contain; border-radius: 4px; width: auto; height: auto;';
    im.addEventListener('click', function (e) { e.stopPropagation(); });
    box.appendChild(im);
    lb.querySelector('[data-lb-count]').textContent = (lbIndex + 1) + ' / ' + GALLERY.length;
    if (!reduce && im.animate) im.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 700, easing: EASE });
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    lb = document.createElement('div');
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Galerija');
    lb.style.cssText = 'position: fixed; inset: 0; z-index: 50; background: rgba(32, 30, 28, 0.96); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 72px 16px 96px; font-family: Jost, sans-serif;';
    lb.innerHTML =
      '<button type="button" data-lb-close aria-label="Zatvori" style="position: absolute; top: 16px; right: 16px; ' + btnStyle() + '">' + svg('M5 5l14 14M19 5L5 19') + '</button>' +
      '<div data-lb-img style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; min-height: 0;"></div>' +
      '<div data-lb-bar style="position: absolute; bottom: 24px; left: 0; right: 0; display: flex; align-items: center; justify-content: center; gap: 24px; color: #D9D3C9; font-size: 14px; letter-spacing: 0.12em;">' +
      '<button type="button" data-lb-prev aria-label="Prethodna fotografija" style="' + btnStyle() + '">' + svg('M15 5l-7 7 7 7') + '</button>' +
      '<span data-lb-count style="min-width: 56px; text-align: center;"></span>' +
      '<button type="button" data-lb-next aria-label="Sledeća fotografija" style="' + btnStyle() + '">' + svg('M9 5l7 7-7 7') + '</button></div>';
    lb.addEventListener('click', closeLb);
    lb.querySelector('[data-lb-bar]').addEventListener('click', function (e) { e.stopPropagation(); });
    lb.querySelector('[data-lb-close]').addEventListener('click', function (e) { e.stopPropagation(); closeLb(); });
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { showLb(lbIndex - 1); });
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { showLb(lbIndex + 1); });
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
    if (!reduce && lb.animate) lb.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    showLb(i);
    lb.querySelector('[data-lb-close]').focus();
  }
  function closeLb() {
    if (!lb) return;
    lb.remove(); lb = null; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  Object.keys(galBtns).forEach(function (k) { galBtns[k].addEventListener('click', function () { openLb(+k); }); });
  window.addEventListener('keydown', function (e) {
    if (lb) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
      if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
    } else if (e.key === 'Escape' && header && header.classList.contains('menu-open')) setMenu(false);
  });
})();
