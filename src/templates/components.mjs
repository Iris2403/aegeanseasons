import { business, url } from '../content/site.mjs';
import { strings, reviews } from '../content/strings.mjs';
import { img, icon, esc, caps, formatPrice, srcOf, imageInfo, plain } from './helpers.mjs';

export const aptCode = (a, lang) => (lang === 'el' ? a.code.replace('D', 'Δ') : a.code);

export function sectionHead({ eyebrow, title, text = '', align = 'left', level = 2, id = '' }) {
  return `<header class="section-head section-head--${align}" data-reveal>
      ${eyebrow ? `<p class="eyebrow">${caps(eyebrow)}</p>` : ''}
      <h${level} class="display-2"${id ? ` id="${id}"` : ''}>${title}</h${level}>
      ${text ? `<p class="lead">${text}</p>` : ''}
    </header>`;
}

/** Availability form, posting to the existing reserve-online booking engine. */
export function bookingForm(lang, { variant = 'bar', idp = 'bf' } = {}) {
  const f = strings[lang].form;
  const opts = (arr, start, sel) => arr.map((label, i) => `<option value="${i + start}"${i + start === sel ? ' selected' : ''}>${label}</option>`).join('');
  return `<form class="booking booking--${variant}" action="${business.bookingUrl}" method="post" data-booking-form>
      <p class="booking__title eyebrow">${caps(f.title)}</p>
      <div class="booking__field booking__field--date">
        <label for="${idp}-in">${f.checkin}</label>
        <input id="${idp}-in" name="checkin" type="date" required data-checkin>
      </div>
      <div class="booking__field booking__field--date">
        <label for="${idp}-out">${f.checkout}</label>
        <input id="${idp}-out" name="checkout" type="date" required data-checkout>
      </div>
      <div class="booking__field">
        <label for="${idp}-ad">${f.adults}</label>
        <select id="${idp}-ad" name="adults">${opts(f.adultsOpt, 1, 2)}</select>
      </div>
      <div class="booking__field">
        <label for="${idp}-ch">${f.children}</label>
        <select id="${idp}-ch" name="children">${opts(f.childrenOpt, 0, 0)}</select>
      </div>
      <div class="booking__field">
        <label for="${idp}-in2">${f.infants}</label>
        <select id="${idp}-in2" name="infants">${opts(f.infantsOpt, 0, 0)}</select>
      </div>
      <button class="btn btn--solid booking__submit" type="submit">${f.submit} ${icon('arrow')}</button>
      ${variant === 'card' ? `<p class="booking__note">${f.secure}</p>` : ''}
    </form>`;
}

export function aptMeta(a, lang) {
  const t = strings[lang];
  return [t.floor[a.floor], t.view[a.view]].join(' · ');
}

export function apartmentCard(a, lang, { sizes = '(min-width: 900px) 46vw, 92vw', i = 0 } = {}) {
  const t = strings[lang];
  const code = aptCode(a, lang);
  const chips = [
    [icon('size'), `${a.size} ${t.sqm}`],
    [icon('users'), t.guestsUpTo(a.guests)],
    [icon(a.outdoor === 'balcony' ? 'wave' : 'terrace'), t.outdoor[a.outdoor]],
    ...(a.accessible ? [[icon('accessible'), t.accessible]] : []),
    ...(a.washer ? [[icon('washer'), t.washer]] : []),
  ];
  return `<article class="apt-card" data-reveal style="--d:${i}">
      <a class="apt-card__link" href="${url(a.id, lang)}">
        <div class="apt-card__media">
          ${img(a.card, { alt: a.gallery.find(([k]) => k === a.card)?.[1][lang] ?? '', sizes })}
          <span class="apt-card__code" aria-hidden="true">${code}</span>
        </div>
        <div class="apt-card__body">
          <p class="eyebrow">${caps(aptMeta(a, lang))}</p>
          <h3 class="apt-card__title">${code} <em>${t.standard}</em></h3>
          <p class="apt-card__text">${a.text[lang][0].split('. ')[0]}.</p>
          <ul class="chips">${chips.map(([ic, l]) => `<li>${ic}${l}</li>`).join('')}</ul>
          <div class="apt-card__foot">
            <span class="price"><small>${t.from}</small> ${formatPrice(a.priceFrom, lang)}</span>
            <span class="link-arrow">${t.discover} ${icon('arrow')}</span>
          </div>
        </div>
      </a>
    </article>`;
}

export function pageHero({ lang, eyebrow, title, lead = '', image, alt = '', size = 'medium', crumbs = [] }) {
  return `<section class="page-hero page-hero--${size}">
      <div class="page-hero__media" data-parallax>
        ${img(image, { alt, eager: true, sizes: '100vw' })}
      </div>
      <div class="page-hero__content container">
        ${crumbs.length ? breadcrumbs(crumbs, lang) : ''}
        ${eyebrow ? `<p class="eyebrow">${caps(eyebrow)}</p>` : ''}
        <h1 class="display-1">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
      </div>
    </section>`;
}

export function breadcrumbs(crumbs, lang) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map(([label, href], i) =>
      i === crumbs.length - 1 ? `<li><span aria-current="page">${label}</span></li>` : `<li><a href="${href}">${label}</a></li>`)
    .join('')}</ol></nav>`;
}

export function ctaBanner({ lang, eyebrow, title, text, image = 'andros/agios-petros-sunset', bookingUrl = business.bookingUrl, bookLabel }) {
  const t = strings[lang];
  return `<section class="cta-banner" aria-labelledby="cta-title">
      <div class="cta-banner__media" data-parallax>${img(image, { alt: '', sizes: '100vw' })}</div>
      <div class="cta-banner__content container" data-reveal>
        ${eyebrow ? `<p class="eyebrow">${caps(eyebrow)}</p>` : ''}
        <h2 class="display-1" id="cta-title">${title}</h2>
        ${text ? `<p class="lead">${text}</p>` : ''}
        <div class="btn-row">
          <a class="btn btn--light" href="${bookingUrl}" rel="noopener">${bookLabel ?? t.book} ${icon('arrow')}</a>
          <a class="btn btn--ghost-light" href="mailto:${business.email}">${t.home.emailUs}</a>
        </div>
        <p class="cta-banner__meta">${business.season[lang]} · ${business.hours[lang]}</p>
      </div>
    </section>`;
}

/** Google map behind a click: no third-party request until the visitor asks for it. */
export function mapEmbed(lang) {
  const m = strings[lang].map;
  return `<div class="map" data-map data-src="${esc(business.mapEmbed)}" data-title="${esc(m.title)}">
      ${img('andros/andros-routes-map', { alt: '', sizes: '(min-width: 900px) 50vw, 100vw', cls: 'map__poster' })}
      <div class="map__overlay">
        <button class="btn btn--solid" type="button" data-map-load>${icon('pin')} ${m.load}</button>
        <a class="link-arrow" href="${business.mapsUrl}" rel="noopener">${strings[lang].detail.openMap} ${icon('external')}</a>
        <p class="map__note">${m.note}</p>
      </div>
    </div>`;
}

export function reviewsBlock(lang) {
  const t = strings[lang];
  return `<div class="reviews" data-carousel>
      <div class="reviews__track" data-carousel-track tabindex="0" role="region" aria-label="${plain(t.home.reviewsTitle)}">
        ${reviews
          .map((r) => `<figure class="review">
            ${icon('quote', 'review__mark')}
            <blockquote><p>${r.text[lang]}</p></blockquote>
            <figcaption><strong>${r.name}</strong><span>${r.country[lang]} · ${t.reviewsFrom[r.source]}</span></figcaption>
          </figure>`)
          .join('')}
      </div>
      <div class="carousel-nav">
        <button type="button" class="icon-btn" data-carousel-prev aria-label="${t.carousel.prev}">${icon('arrowLeft')}</button>
        <button type="button" class="icon-btn" data-carousel-next aria-label="${t.carousel.next}">${icon('arrow')}</button>
      </div>
    </div>`;
}

/** Thumbnail that opens the shared lightbox. `group` ties images together. */
export function galleryItem(key, alt, { group, sizes, cls = '', index }) {
  const full = srcOf(key, 2400);
  const { width, height } = imageInfo(key);
  return `<a class="g-item ${cls}" href="${full}" data-lightbox="${group}" data-index="${index}" data-w="${width}" data-h="${height}" data-alt="${esc(alt)}">
      ${img(key, { alt, sizes })}
    </a>`;
}

export function lightbox(lang) {
  const t = strings[lang].lightbox;
  return `<dialog class="lightbox" data-lightbox-dialog aria-label="${t.label}">
    <div class="lightbox__stage">
      <img alt="" data-lightbox-img>
    </div>
    <p class="lightbox__count" data-lightbox-count aria-live="polite"></p>
    <button class="icon-btn lightbox__close" type="button" data-lightbox-close aria-label="${t.close}">${icon('close')}</button>
    <button class="icon-btn lightbox__prev" type="button" data-lightbox-prev aria-label="${t.prev}">${icon('arrowLeft')}</button>
    <button class="icon-btn lightbox__next" type="button" data-lightbox-next aria-label="${t.next}">${icon('arrow')}</button>
  </dialog>`;
}

export function guideCard(id, lang, title, image, { sizes = '(min-width: 900px) 30vw, 80vw', i = 0 } = {}) {
  const meta = strings[lang].guideMeta[id];
  return `<article class="guide-card" data-reveal style="--d:${i % 3}">
      <a href="${url(id, lang)}">
        <div class="guide-card__media">${img(image, { alt: '', sizes })}</div>
        <p class="eyebrow">${caps(meta.distance)}</p>
        <h3 class="guide-card__title">${title}</h3>
        <p>${meta.blurb}</p>
        <span class="link-arrow">${strings[lang].readMore} ${icon('arrow')}</span>
      </a>
    </article>`;
}

export const guideImages = {
  'agios-petros': 'andros/agios-petros-beach',
  gavrio: 'andros/gavrio',
  batsi: 'andros/batsi',
  korthi: 'andros/korthi',
  chora: 'andros/chora',
  'andros-routes': 'andros/agios-petros-tower',
};
export const guideHero = { ...guideImages, 'agios-petros': 'andros/agios-petros-sunset' };
export const guideOrder = ['agios-petros', 'gavrio', 'batsi', 'korthi', 'chora', 'andros-routes'];
