import { business, routes, url, SITE_URL } from '../content/site.mjs';
import { strings } from '../content/strings.mjs';
import { esc, plain, icon, logo, srcOf, caps } from './helpers.mjs';

const YEAR = new Date().getFullYear();

/** Full HTML document. */
export function layout(page, body) {
  const { lang, id, title, description, image = 'andros/agios-petros-beach', jsonld = [], headerTone = 'light', noindex = false } = page;
  const t = strings[lang];
  const other = lang === 'en' ? 'el' : 'en';
  const canonical = id ? SITE_URL + url(id, lang) : null;
  const ogImage = SITE_URL + srcOf(image, 1200);
  const fontPreloads = (lang === 'el'
    ? ['noto-serif-display-greek-300-normal', 'manrope-greek-400-normal', 'manrope-latin-400-normal']
    : ['noto-serif-display-latin-300-normal', 'manrope-latin-400-normal']
  ).map((f) => `<link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n  ');

  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(plain(title))}</title>
  <meta name="description" content="${esc(plain(description))}">
  ${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  ${canonical ? `<link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${SITE_URL + url(id, 'en')}">
  <link rel="alternate" hreflang="el" href="${SITE_URL + url(id, 'el')}">
  <link rel="alternate" hreflang="x-default" href="${SITE_URL + url(id, 'en')}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Aegean Seasons">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${strings[other].locale}">
  <meta property="og:title" content="${esc(plain(title))}">
  <meta property="og:description" content="${esc(plain(description))}">
  ${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#F6F1E8">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  ${fontPreloads}
  <link rel="stylesheet" href="/assets/styles.css?v=__CSS_HASH__">
  <script>document.documentElement.classList.replace('no-js','js')</script>
  <script src="/assets/main.js?v=__JS_HASH__" defer></script>
  ${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n  ')}
</head>
<body class="tone-${headerTone}" data-page="${id ?? '404'}">
  <a class="skip-link" href="#main">${t.skip}</a>
  ${header(page)}
  <main id="main" tabindex="-1">
${body}
  </main>
  ${footer(page)}
  ${mobileBookBar(page)}
</body>
</html>`;
}

const navItems = (lang) => {
  const t = strings[lang].nav;
  return [
    ['apartments', t.apartments, ['apartments', 'd1', 'd2', 'd3', 'd4']],
    ['facilities', t.facilities, ['facilities']],
    ['andros', t.andros, ['andros', 'agios-petros', 'gavrio', 'batsi', 'korthi', 'chora', 'andros-routes']],
    ['contact', t.contact, ['contact']],
  ];
};

function langSwitch(page, cls = '') {
  const { lang, id } = page;
  const target = id ?? 'home';
  return `<div class="lang ${cls}" role="group" aria-label="${strings[lang].nav.language}">
      <a href="${url(target, 'en')}" hreflang="en" lang="en" ${lang === 'en' ? 'aria-current="true"' : ''}>EN</a>
      <span aria-hidden="true">/</span>
      <a href="${url(target, 'el')}" hreflang="el" lang="el" ${lang === 'el' ? 'aria-current="true"' : ''}>ΕΛ</a>
    </div>`;
}

function header(page) {
  const { lang, id } = page;
  const t = strings[lang];
  const links = navItems(lang)
    .map(([rid, label, group]) => `<li><a href="${url(rid, lang)}"${group.includes(id) ? ' aria-current="page"' : ''}>${label}</a></li>`)
    .join('');
  const mobileLinks = [['home', t.nav.home, ['home']], ...navItems(lang)]
    .map(([rid, label, group], i) =>
      `<li style="--i:${i}"><a href="${url(rid, lang)}"${group.includes(id) ? ' aria-current="page"' : ''}><span class="menu__num">0${i + 1}</span>${label}</a></li>`)
    .join('');

  return `<header class="site-header" data-header>
    <div class="site-header__inner">
      <a class="site-header__brand" href="${url('home', lang)}">${logo('Aegean Seasons Apartments')}</a>
      <nav class="site-nav" aria-label="${t.nav.primary}">
        <ul>${links}</ul>
      </nav>
      <div class="site-header__actions">
        ${langSwitch(page, 'lang--header')}
        <a class="btn btn--small btn--solid site-header__book" href="${business.bookingUrl}" rel="noopener">${t.book}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
          <span class="menu-toggle__label">${t.nav.menu}</span>
          <span class="menu-toggle__lines" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
  </header>
  <div class="menu" id="menu" hidden data-menu aria-label="${t.nav.primary}" role="dialog" aria-modal="true">
    <div class="menu__inner">
      <nav><ul class="menu__links">${mobileLinks}</ul></nav>
      <div class="menu__foot">
        <a class="btn btn--solid btn--block" href="${business.bookingUrl}" rel="noopener">${t.book}</a>
        <p><a href="mailto:${business.email}">${business.email}</a><br>${business.address[lang]}</p>
        ${langSwitch(page, 'lang--menu')}
      </div>
    </div>
  </div>`;
}

function footer(page) {
  const { lang } = page;
  const t = strings[lang];
  const f = t.footer;
  const a = (rid, label) => `<li><a href="${url(rid, lang)}">${label}</a></li>`;
  return `<footer class="site-footer">
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <a href="${url('home', lang)}" class="site-footer__logo">${logo('Aegean Seasons Apartments')}</a>
          <p>${f.tagline}</p>
          <a class="btn btn--light" href="${business.bookingUrl}" rel="noopener">${t.book} ${icon('arrow')}</a>
        </div>
        <div class="site-footer__cols">
          <div>
            <h2 class="eyebrow">${caps(f.stay)}</h2>
            <ul>
              ${a('apartments', t.nav.apartments)}
              ${['d1', 'd2', 'd3', 'd4'].map((d) => a(d, t.aptName(lang === 'el' ? d.toUpperCase().replace('D', 'Δ') : d.toUpperCase()))).join('')}
              ${a('facilities', t.nav.facilities)}
            </ul>
          </div>
          <div>
            <h2 class="eyebrow">${caps(f.explore)}</h2>
            <ul>
              ${a('andros', t.androsPage.eyebrow)}
              ${['agios-petros', 'gavrio', 'batsi', 'korthi', 'chora', 'andros-routes'].map((g) => a(g, page.guideTitles[g])).join('')}
            </ul>
          </div>
          <div>
            <h2 class="eyebrow">${caps(f.contact)}</h2>
            <ul class="site-footer__contact">
              <li><a href="mailto:${business.email}">${icon('mail')}${business.email}</a></li>
              <li><a href="${business.mapsUrl}" rel="noopener">${icon('pin')}${business.address[lang]}</a></li>
              <li>${icon('calendar')}${business.season[lang]}</li>
              <li>${icon('clock')}${business.hours[lang]}</li>
            </ul>
            <ul class="socials" aria-label="${t.contactPage.follow}">
              ${business.socials.map((s) => `<li><a href="${s.url}" rel="noopener" aria-label="${s.label}">${icon(s.id)}</a></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
      <div class="site-footer__badges">
        <a class="espa" href="${business.espaPdf[lang]}" target="_blank" rel="noopener" title="${f.espa}">
          <img src="/badges/espa-banner-${lang}.webp" width="${lang === 'el' ? 613 : 601}" height="${lang === 'el' ? 80 : 82}" alt="${f.espa}" loading="lazy">
        </a>
        <a href="${url('andros-routes', lang)}" class="routes-badge"><img src="/badges/andros-routes-supporter-2025.webp" width="214" height="300" alt="${f.routes}" loading="lazy"></a>
        <img class="cards" src="/badges/cards.png" width="232" height="28" alt="${f.cards}" loading="lazy">
      </div>
      <div class="site-footer__bottom">
        <p>${f.rights(YEAR)}</p>
        <p>${f.reg}</p>
        <p><a href="${url('privacy', lang)}">${f.privacy}</a></p>
      </div>
    </div>
  </footer>`;
}

function mobileBookBar(page) {
  const t = strings[page.lang];
  const target = page.bookingUrl ?? business.bookingUrl;
  return `<div class="book-bar" data-book-bar>
    <a class="btn btn--solid" href="${target}" rel="noopener">${t.book}</a>
    <a class="book-bar__mail" href="mailto:${business.email}" aria-label="${t.home.emailUs}">${icon('mail')}</a>
  </div>`;
}

export { routes };
