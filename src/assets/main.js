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
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header && !body.classList.contains('menu-open')) {
      header.classList.toggle('is-solid', y > 40);
      header.classList.toggle('is-hidden', y > 500 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove('is-hidden');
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
  const footer = $('.site-footer');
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
  /* Sends in the background (FormSubmit's AJAX endpoint) and reports back on
     the page. Without JavaScript the form posts normally and returns here. */
  $$('[data-contact-form]').forEach((form) => {
    const status = $('[data-form-status]', form);
    const button = $('button[type="submit"]', form);
    const say = (ok) => {
      status.className = 'form-status ' + (ok ? 'is-ok' : 'is-error');
      status.textContent = ok ? status.dataset.ok : status.dataset.fail + ' ';
      if (!ok) {
        const a = document.createElement('a');
        a.href = `mailto:${form.dataset.to}`; a.textContent = form.dataset.to;
        status.append(a, '.');
      }
    };
    if (new URLSearchParams(location.search).has('sent')) say(true);
    form.addEventListener('submit', async (e) => {
      if (!form.checkValidity()) return;
      e.preventDefault();
      const label = button.innerHTML;
      button.disabled = true;
      button.textContent = button.dataset.sending;
      const data = Object.fromEntries(new FormData(form));
      data._subject = `${form.dataset.subject} · ${data.name}`;
      data._replyto = data.email;
      try {
        const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));
        const ok = res.ok && String(json.success) === 'true';
        say(ok);
        if (ok) form.reset();
      } catch {
        say(false);
      } finally {
        button.disabled = false;
        button.innerHTML = label;
      }
    });
  });
})();
