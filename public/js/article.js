/* Shared behaviour for article pages (public/articles/*.html).
   - Theme: same storage key and class as the main site (next-themes: localStorage
     "theme" = light | dark | system, class "dark" on <html>). The early, render-
     blocking part lives in a tiny inline script in each page's <head>.
   - Mobile menu, navbar shadow, table of contents with scroll spy, reading time,
     figure zoom and back-to-top. No dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---- Theme toggle ---- */
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var dark = !root.classList.contains('dark');
      root.classList.toggle('dark', dark);
      root.style.colorScheme = dark ? 'dark' : 'light';
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* storage blocked */ }
    });
  }

  /* ---- Navbar: shadow on scroll, mobile sheet ---- */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.site-nav__burger');
  var sheet = document.getElementById('site-nav-sheet');
  function setMenu(open) {
    if (!burger || !sheet) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger && sheet) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    sheet.addEventListener('click', function (e) { if (e.target === sheet) setMenu(false); });
  }

  /* ---- Back to top ---- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 4);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Reading time (about 230 words per minute) ---- */
  var body = document.querySelector('.article-body');
  var rt = document.querySelector('[data-reading-time]');
  if (body && rt) {
    var words = (body.innerText || body.textContent || '').trim().split(/\s+/).length;
    rt.textContent = Math.max(1, Math.round(words / 230)) + ' min read';
  }

  /* ---- Table of contents from the article's h2 headings ---- */
  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  }
  var heads = body ? Array.prototype.filter.call(body.querySelectorAll('h2'), function (h) {
    return !h.closest('.article-tags, .article-related, .tldr-box') && h.textContent.trim();
  }) : [];
  var lists = document.querySelectorAll('[data-toc]');
  if (heads.length >= 3 && lists.length) {
    var used = {};
    heads.forEach(function (h) {
      if (!h.id) {
        var base = slug(h.textContent) || 'section', id = base, n = 2;
        while (document.getElementById(id) || used[id]) id = base + '-' + n++;
        h.id = id;
      }
      used[h.id] = true;
    });
    lists.forEach(function (ol) {
      heads.forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        ol.appendChild(li);
      });
    });
    document.querySelectorAll('.toc-mobile a').forEach(function (a) {
      a.addEventListener('click', function () { a.closest('details').removeAttribute('open'); });
    });
    if ('IntersectionObserver' in window) {
      var links = document.querySelectorAll('.article-toc a');
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id); });
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      heads.forEach(function (h) { spy.observe(h); });
    }
  } else {
    document.querySelectorAll('.article-toc, .toc-mobile').forEach(function (el) { el.remove(); });
    document.querySelectorAll('.article-layout').forEach(function (el) { el.classList.add('article-layout--no-toc'); });
  }

  /* ---- Figure zoom ---- */
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Enlarged figure');
  box.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var lastFocus = null;
  function closeBox() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('.article-body img.article-img, .article-body .qual img, .article-body figure img');
    if (!img || img.closest('a')) return;
    lastFocus = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lightbox__close').focus();
  });
  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!box.hidden) closeBox();
    else setMenu(false);
  });
})();
