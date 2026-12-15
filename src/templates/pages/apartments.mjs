import { business, url } from '../../content/site.mjs';
import { strings } from '../../content/strings.mjs';
import { apartments } from '../../content/apartments.mjs';
import { img, icon, caps, formatPrice, srcOf, esc } from '../helpers.mjs';
import {
  pageHero, sectionHead, bookingForm, ctaBanner, aptCode, aptMeta, galleryItem, lightbox, mapEmbed,
} from '../components.mjs';

const yes = '<span class="tick" aria-hidden="true">●</span>';

// ------------------------------------------------------------ overview
export function apartmentsPage(lang) {
  const t = strings[lang];
  const p = t.apartmentsPage;

  const rows = apartments.map((a, i) => {
    const code = aptCode(a, lang);
    const [g1, g2] = [a.gallery[0], a.gallery[1]];
    return `<article class="apt-row${i % 2 ? ' apt-row--alt' : ''}" aria-labelledby="row-${a.id}">
      <div class="apt-row__media">
        <a href="${url(a.id, lang)}" class="apt-row__main" data-reveal="img" tabindex="-1" aria-hidden="true">${img(g1[0], { alt: g1[1][lang], sizes: '(min-width: 900px) 40vw, 92vw' })}</a>
        <div class="apt-row__second" data-reveal="img">${img(g2[0], { alt: g2[1][lang], sizes: '(min-width: 900px) 20vw, 45vw' })}</div>
      </div>
      <div class="apt-row__copy" data-reveal>
        <p class="eyebrow">${caps(aptMeta(a, lang))}</p>
        <h2 class="display-2" id="row-${a.id}"><span class="apt-row__code">${code}</span> <em>${t.standard}</em></h2>
        <p>${a.text[lang][0]}</p>
        <ul class="chips">
          <li>${icon('size')}${a.size} ${t.sqm}</li>
          <li>${icon('users')}${t.guestsUpTo(a.guests)}</li>
          <li>${icon('bed')}${t.beds[a.beds]}</li>
          <li>${icon(a.outdoor === 'balcony' ? 'wave' : 'terrace')}${t.outdoor[a.outdoor]}</li>
          ${a.accessible ? `<li>${icon('accessible')}${t.accessible}</li>` : ''}
          ${a.washer ? `<li>${icon('washer')}${t.washer}</li>` : ''}
        </ul>
        <div class="apt-row__foot">
          <span class="price"><small>${t.from}</small> ${formatPrice(a.priceFrom, lang)}</span>
          <div class="btn-row">
            <a class="btn btn--solid" href="${url(a.id, lang)}">${t.discover} ${icon('arrow')}</a>
            <a class="btn btn--ghost" href="${business.bookingRoomUrl(a.bookingCode)}" rel="noopener">${t.bookShort}</a>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');

  const compare = `<section class="section section--sand" aria-labelledby="cmp-title">
    <div class="container">
      ${sectionHead({ eyebrow: t.facts.title, title: p.compare, id: 'cmp-title' })}
      <div class="table-wrap" data-reveal tabindex="0" role="region" aria-labelledby="cmp-title">
        <table class="compare">
          <thead><tr><th scope="col"><span class="sr-only">${t.apartment}</span></th>${apartments.map((a) => `<th scope="col"><a href="${url(a.id, lang)}">${aptCode(a, lang)}</a></th>`).join('')}</tr></thead>
          <tbody>
            <tr><th scope="row">${t.facts.size}</th>${apartments.map((a) => `<td>${a.size} ${t.sqm}</td>`).join('')}</tr>
            <tr><th scope="row">${t.facts.guests}</th>${apartments.map((a) => `<td>1–${a.guests}</td>`).join('')}</tr>
            <tr><th scope="row">${t.facts.floor}</th>${apartments.map((a) => `<td>${t.floor[a.floor]}</td>`).join('')}</tr>
            <tr><th scope="row">${t.facts.view}</th>${apartments.map((a) => `<td>${t.view[a.view]}</td>`).join('')}</tr>
            <tr><th scope="row">${t.facts.outdoor}</th>${apartments.map((a) => `<td>${t.outdoor[a.outdoor]}</td>`).join('')}</tr>
            <tr><th scope="row">${t.facts.beds}</th>${apartments.map((a) => `<td>${t.beds[a.beds]}</td>`).join('')}</tr>
            <tr><th scope="row">${t.accessible}</th>${apartments.map((a) => `<td>${a.accessible ? yes + `<span class="sr-only">✓</span>` : '–'}</td>`).join('')}</tr>
            <tr><th scope="row">${t.washer}</th>${apartments.map((a) => `<td>${a.washer ? yes + `<span class="sr-only">✓</span>` : '–'}</td>`).join('')}</tr>
            <tr><th scope="row">${t.from}</th>${apartments.map((a) => `<td>${formatPrice(a.priceFrom, lang)}</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
      <p class="fine" data-reveal>${t.priceNote}</p>
    </div>
  </section>`;

  return [
    pageHero({ lang, eyebrow: p.eyebrow, title: p.heading, lead: p.lead, image: 'property/facade', alt: '', size: 'medium' }),
    `<div class="container booking-dock">${bookingForm(lang, { idp: 'apts' })}</div>`,
    `<section class="section" aria-label="${p.eyebrow}"><div class="container apt-rows">${rows}</div></section>`,
    compare,
    ctaBanner({ lang, eyebrow: t.home.ctaEyebrow, title: t.home.ctaTitle, text: t.home.ctaText }),
  ].join('\n');
}

// ------------------------------------------------------------ detail
export function apartmentPage(a, lang) {
  const t = strings[lang];
  const d = t.detail;
  const code = aptCode(a, lang);
  const others = apartments.filter((x) => x.id !== a.id);
  const roomUrl = business.bookingRoomUrl(a.bookingCode);

  const mosaic = `<section class="apt-hero" aria-label="${t.lightbox.label}">
    <div class="apt-mosaic" data-count="${a.gallery.length}">
      ${a.gallery.slice(0, 5).map(([k, alt], i) => galleryItem(k, alt[lang], {
        group: a.id, index: i, cls: i === 0 ? 'apt-mosaic__main' : '',
        sizes: i === 0 ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 21vw, 50vw',
      })).join('')}
      <div hidden>${a.gallery.slice(5).map(([k, alt], i) => `<a href="${srcOf(k, 2400)}" data-lightbox="${a.id}" data-index="${i + 5}" data-alt="${esc(alt[lang])}"></a>`).join('')}</div>
      <button class="btn btn--light btn--small apt-mosaic__all" type="button" data-lightbox-open="${a.id}">${icon('grid')} ${t.viewPhotos(a.gallery.length)}</button>
    </div>
  </section>`;

  const facts = [
    ['size', t.facts.size, `${a.size} ${t.sqm}`],
    ['users', t.facts.guests, t.guestsUpTo(a.guests)],
    ['stairs', t.facts.floor, t.floor[a.floor]],
    ['eye', t.facts.view, t.view[a.view]],
    [a.outdoor === 'balcony' ? 'wave' : 'terrace', t.facts.outdoor, t.outdoor[a.outdoor]],
    ['parking', t.facts.parking, t.facts.parkingVal],
    ['wifi', t.facts.wifi, t.facts.wifiVal],
    ['ac', t.facts.climate, t.facts.climateVal],
    ['key', t.facts.access, t.facts.accessVal],
  ];

  const amenityGroups = Object.entries(a.amenities)
    .map(([g, list]) => `<div class="amen-group">
        <h3 class="eyebrow">${caps(t.amenityGroups[g])}</h3>
        <ul>${list.map((k) => `<li>${t.amenity[k]}</li>`).join('')}</ul>
      </div>`).join('');

  const body = `<div class="container apt-layout">
    <div class="apt-main">
      <header class="apt-title">
        <nav class="crumbs crumbs--dark" aria-label="Breadcrumb"><ol>
          <li><a href="${url('home', lang)}">${t.nav.home}</a></li>
          <li><a href="${url('apartments', lang)}">${t.nav.apartments}</a></li>
          <li><span aria-current="page">${code}</span></li>
        </ol></nav>
        <p class="eyebrow">${caps(aptMeta(a, lang))}${a.accessible ? ' · ' + caps(t.accessible) : ''}</p>
        <h1 class="display-1">${code} <em>${t.standard}</em></h1>
        <ul class="key-facts">
          <li>${icon('size')}<span>${a.size} ${t.sqm}</span></li>
          <li>${icon('users')}<span>${t.guestsUpTo(a.guests)}</span></li>
          <li>${icon('bed')}<span>${t.beds[a.beds]}</span></li>
        </ul>
      </header>

      <section class="apt-section" aria-labelledby="ov-title">
        <h2 class="display-3" id="ov-title">${d.overview}</h2>
        <div class="prose prose--lead">${a.text[lang].map((p) => `<p>${p}</p>`).join('')}</div>
      </section>

      <section class="apt-section" aria-labelledby="sl-title">
        <h2 class="display-3" id="sl-title">${t.sleeping.title}</h2>
        <div class="sleep-cards">
          <div class="sleep-card">${icon('bed', 'icon icon--lg')}<h3>${t.sleeping.bedroom}</h3><p>${t.sleeping[a.beds]}</p></div>
          <div class="sleep-card">${icon('sofa', 'icon icon--lg')}<h3>${t.sleeping.living}</h3><p>${t.sleeping.sofa}</p></div>
        </div>
      </section>

      <section class="apt-section" aria-labelledby="am-title">
        <h2 class="display-3" id="am-title">${d.amenities}</h2>
        <div class="amen-groups">${amenityGroups}</div>
      </section>

      <section class="apt-section" aria-labelledby="pd-title">
        <h2 class="display-3" id="pd-title">${t.facts.title}</h2>
        <dl class="details">
          ${facts.map(([ic, k, v]) => `<div>${icon(ic)}<dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </section>

      <section class="apt-section" aria-labelledby="lc-title">
        <h2 class="display-3" id="lc-title">${d.location}</h2>
        <p class="prose">${d.locationText}</p>
        <dl class="distances">
          ${t.home.distances.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
        ${mapEmbed(lang)}
      </section>
    </div>

    <aside class="apt-aside" aria-label="${t.book}">
      <div class="book-card">
        <p class="book-card__price"><small>${t.from}</small> ${formatPrice(a.priceFrom, lang)}</p>
        <p class="fine">${t.priceNote}</p>
        <a class="btn btn--solid btn--block" href="${roomUrl}" rel="noopener">${d.bookThis(code)} ${icon('arrow')}</a>
        <div class="book-card__divider"><span>${caps(t.form.title)}</span></div>
        ${bookingForm(lang, { variant: 'card', idp: 'apt' }).replace(`<p class="booking__title eyebrow">${caps(t.form.title)}</p>`, '')}
        <p class="book-card__contact">${icon('mail')}<a href="mailto:${business.email}?subject=${encodeURIComponent(code)}">${business.email}</a></p>
      </div>
    </aside>
  </div>`;

  const otherApts = `<section class="section section--sand" aria-labelledby="oth-title">
    <div class="container">
      ${sectionHead({ eyebrow: t.nav.apartments, title: d.others, id: 'oth-title' })}
      <div class="mini-grid">
        ${others.map((o, i) => `<a class="mini-card" href="${url(o.id, lang)}" data-reveal style="--d:${i}">
          <div class="mini-card__media">${img(o.card, { alt: '', sizes: '(min-width: 900px) 30vw, 80vw' })}</div>
          <p class="eyebrow">${caps(aptMeta(o, lang))}</p>
          <h3 class="mini-card__title">${aptCode(o, lang)} <em>${t.standard}</em></h3>
          <p class="mini-card__meta">${o.size} ${t.sqm} · ${t.guestsUpTo(o.guests)} · <span class="price"><small>${t.from}</small> ${formatPrice(o.priceFrom, lang)}</span></p>
        </a>`).join('')}
      </div>
    </div>
  </section>`;

  return [
    mosaic,
    body,
    otherApts,
    ctaBanner({ lang, eyebrow: t.home.ctaEyebrow, title: d.ctaTitle(code), text: d.bookLead, image: a.cover, bookingUrl: roomUrl, bookLabel: d.bookThis(code) }),
    lightbox(lang),
  ].join('\n');
}
