/* Aegean Seasons · progressive enhancements. The site works without this file. */
(() => {
  'use strict';
  const doc = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ------------------------------------------------ header: solid on scroll, hides when scrolling down */
  const header = $('[data-header]');
  const bookBar = $('[data-book-bar]');
  const footer = $('.site-footer');
  let lastY = window.scrollY;
  let ticking = false;
  const heroEnd = () => (($('.hero, .page-hero, .apt-hero') || {}).offsetHeight || 400) * 0.6;

  function onScroll() {
    const y = window.scrollY;
    if (header && !body.classList.contains('menu-open')) {
      header.classList.toggle('is-solid', y > 40);
      header.classList.toggle('is-hidden', y > 500 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove('is-hidden');
    }
    if (bookBar) {
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
      bookBar.classList.toggle('is-visible', y > heroEnd() && !nearFooter);
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------ mobile menu */
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  const main = $('#main');
  if (toggle && menu) {
    const label = $('.menu-toggle__label', toggle);
    const openText = label.textContent;
    const closeText = doc.lang === 'el' ? 'Κλείσιμο' : 'Close';
    const focusables = () => $$('a, button', menu).concat(toggle);

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      label.textContent = open ? closeText : openText;
      body.classList.toggle('menu-open', open);
      [main, footer].forEach((el) => el && (el.inert = open));
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add('is-open'));
        header.classList.remove('is-hidden');
        setTimeout(() => $('a', menu)?.focus(), 50);
      } else {
        menu.classList.remove('is-open');
        setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reduceMotion ? 0 : 450);
        toggle.focus();
      }
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        const f = focusables();
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.matchMedia('(min-width: 1080px)').addEventListener('change', (e) => e.matches && toggle.getAttribute('aria-expanded') === 'true' && setOpen(false));
  }

  /* ------------------------------------------------ reveal on scroll */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    doc.classList.add('reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------ subtle parallax on hero images */
  const parallax = $$('[data-parallax]');
  if (parallax.length && !reduceMotion) {
    const run = () => {
      parallax.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const shift = (r.top + r.height / 2 - window.innerHeight / 2) * -0.08;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.08)`;
      });
    };
    let p = false;
    window.addEventListener('scroll', () => { if (!p) { p = true; requestAnimationFrame(() => { run(); p = false; }); } }, { passive: true });
    run();
  }

  /* ------------------------------------------------ booking forms: sensible dates */
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$('[data-booking-form]').forEach((form) => {
    const inp = $('[data-checkin]', form);
    const out = $('[data-checkout]', form);
    const today = new Date();
    inp.min = iso(today);
    const sync = () => {
      if (!inp.value) return;
      const next = new Date(inp.value);
      next.setDate(next.getDate() + 1);
      out.min = iso(next);
      if (!out.value || out.value <= inp.value) out.value = iso(next);
    };
    inp.addEventListener('change', sync);
    out.min = iso(new Date(today.getTime() + 864e5));
  });

  /* ------------------------------------------------ lightbox */
  const dialog = $('[data-lightbox-dialog]');
  if (dialog && typeof dialog.showModal === 'function') {
    const imgEl = $('[data-lightbox-img]', dialog);
    const count = $('[data-lightbox-count]', dialog);
    let items = [];
    let index = 0;
    let opener = null;

    const show = (i) => {
      index = (i + items.length) % items.length;
      const a = items[index];
      imgEl.classList.add('is-loading');
      imgEl.onload = () => imgEl.classList.remove('is-loading');
      imgEl.src = a.getAttribute('href');
      imgEl.alt = a.dataset.alt || '';
      count.textContent = `${index + 1} / ${items.length}`;
      const pre = items[(index + 1) % items.length];
      if (pre) new Image().src = pre.getAttribute('href');
    };
    const open = (group, i, from) => {
      items = $$(`[data-lightbox="${group}"]`).sort((x, y) => x.dataset.index - y.dataset.index);
      if (!items.length) return;
      opener = from;
      dialog.showModal();
      show(i);
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-lightbox]');
      if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); open(a.dataset.lightbox, Number(a.dataset.index), a); }
      const all = e.target.closest('[data-lightbox-open]');
      if (all) open(all.dataset.lightboxOpen, 0, all);
    });
    $('[data-lightbox-close]', dialog).addEventListener('click', () => dialog.close());
    $('[data-lightbox-prev]', dialog).addEventListener('click', () => show(index - 1));
    $('[data-lightbox-next]', dialog).addEventListener('click', () => show(index + 1));
    dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.classList.contains('lightbox__stage')) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'ArrowLeft') show(index - 1);
    });
    dialog.addEventListener('close', () => { imgEl.removeAttribute('src'); opener?.focus(); });
    let sx = null;
    dialog.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* ------------------------------------------------ carousels (reviews) */
  $$('[data-carousel]').forEach((c) => {
    const track = $('[data-carousel-track]', c);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 24;
    $('[data-carousel-prev]', c)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    $('[data-carousel-next]', c)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  });

  /* ------------------------------------------------ Google map: load on request only */
  $$('[data-map]').forEach((m) => {
    $('[data-map-load]', m)?.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = m.dataset.src;
      f.title = m.dataset.title;
      f.loading = 'lazy';
      f.allowFullscreen = true;
      f.referrerPolicy = 'no-referrer-when-downgrade';
      m.appendChild(f);
      $('.map__overlay', m)?.remove();
      f.focus();
    });
  });

  /* ------------------------------------------------ contact form: compose an email */
  $$('[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      if (!form.checkValidity()) return;
      e.preventDefault();
      const d = new FormData(form);
      const bodyText = `${d.get('message')}\n\n— ${d.get('name')}\n${d.get('email')}`;
      window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(form.dataset.subject + ' · ' + d.get('name'))}&body=${encodeURIComponent(bodyText)}`;
    });
  });
})();
