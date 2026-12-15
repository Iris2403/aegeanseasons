import { business, url } from '../../content/site.mjs';
import { strings } from '../../content/strings.mjs';
import { apartments } from '../../content/apartments.mjs';
import { img, icon, caps } from '../helpers.mjs';
import {
  sectionHead, bookingForm, apartmentCard, ctaBanner, mapEmbed, reviewsBlock,
  galleryItem, lightbox, guideCard, guideImages, guideOrder,
} from '../components.mjs';

const galleryKeys = [
  ['property/facade', { en: 'Aegean Seasons: white walls, natural stone and blue balconies', el: 'Aegean Seasons: λευκοί τοίχοι, φυσική πέτρα και μπλε μπαλκόνια' }, 'g-tall'],
  ['apartments/d3-14', null, ''],
  ['andros/agios-petros-beach', { en: 'Aerial view of Agios Petros beach', el: 'Η παραλία του Αγίου Πέτρου από ψηλά' }, 'g-wide'],
  ['apartments/d4-10', null, ''],
  ['apartments/d1-04', null, 'g-tall'],
  ['property/whitewash', { en: 'Whitewashed walls and blue railings under a clear sky', el: 'Ασβεστωμένοι τοίχοι και μπλε κάγκελα κάτω από καθαρό ουρανό' }, ''],
  ['apartments/d3-10', null, ''],
  ['andros/batsi', { en: 'Fishing boats in the harbour of Batsi', el: 'Ψαρόβαρκες στο λιμάνι του Μπατσίου' }, 'g-wide'],
  ['apartments/d2-06', null, ''],
  ['apartments/d3-12', null, ''],
  ['apartments/d4-14', null, ''],
  ['andros/chora', { en: 'Chora, the capital of Andros, on its peninsula', el: 'Η Χώρα της Άνδρου στη χερσόνησό της' }, ''],
];

export function home(lang, ctx) {
  const t = strings[lang];
  const h = t.home;
  const altFor = (key) => {
    for (const a of apartments) {
      const g = a.gallery.find(([k]) => k === key);
      if (g) return g[1][lang];
    }
    return '';
  };

  const hero = `<section class="hero" aria-labelledby="hero-title">
    <div class="hero__media" data-parallax>
      ${img('andros/agios-petros-beach', { alt: h.heroCaption, eager: true, sizes: '100vw' })}
    </div>
    <div class="hero__content container">
      <p class="eyebrow hero__eyebrow">${caps(h.heroEyebrow)}</p>
      <h1 class="hero__title" id="hero-title">${h.heroTitle}</h1>
      <p class="hero__text">${h.heroText}</p>
      <div class="btn-row">
        <a class="btn btn--light" href="${url('apartments', lang)}">${t.explore} ${icon('arrow')}</a>
        <a class="btn btn--ghost-light" href="${business.bookingUrl}" rel="noopener">${t.book}</a>
      </div>
    </div>
    <a class="hero__scroll" href="#intro"><span>${t.scroll}</span><i aria-hidden="true"></i></a>
    <p class="hero__caption" aria-hidden="true">${h.heroCaption}</p>
  </section>
  <div class="container booking-dock">${bookingForm(lang, { variant: 'bar', idp: 'home' })}</div>`;

  const intro = `<section class="intro section" id="intro" aria-labelledby="intro-title">
    <div class="container intro__grid">
      <div class="intro__copy">
        <p class="eyebrow" data-reveal>${caps(h.introEyebrow)}</p>
        <h2 class="intro__quote display-2" id="intro-title" data-reveal>${h.introQuote}</h2>
        <div class="intro__text prose" data-reveal>
          ${h.introText.map((p) => `<p>${p}</p>`).join('')}
          <p class="signature">${h.introSign}</p>
        </div>
      </div>
      <div class="intro__images">
        <figure class="intro__img intro__img--a" data-reveal="img">${img('property/stone-balcony', { alt: lang === 'el' ? 'Η πρόσοψη του Aegean Seasons σε πέτρα και λευκό' : 'The Aegean Seasons façade in stone and white', sizes: '(min-width: 900px) 34vw, 70vw' })}</figure>
        <figure class="intro__img intro__img--b" data-reveal="img">${img('apartments/d3-11', { alt: altFor('apartments/d3-11'), sizes: '(min-width: 900px) 22vw, 50vw' })}</figure>
      </div>
    </div>
    <div class="container">
      <dl class="facts" data-reveal>
        ${h.facts.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join('')}
      </dl>
    </div>
  </section>`;

  const apts = `<section class="section section--sand" aria-labelledby="apts-title">
    <div class="container">
      <div class="split-head">
        ${sectionHead({ eyebrow: h.aptEyebrow, title: h.aptTitle, id: 'apts-title' })}
        <div class="split-head__aside" data-reveal>
          <p class="lead">${h.aptText}</p>
          <a class="link-arrow" href="${url('apartments', lang)}">${t.viewAll} ${icon('arrow')}</a>
        </div>
      </div>
      <div class="apt-grid">
        ${apartments.map((a, i) => apartmentCard(a, lang, { i: i % 2 })).join('')}
      </div>
    </div>
  </section>`;

  const experience = `<section class="section experience" aria-labelledby="exp-title">
    <div class="container">
      ${sectionHead({ eyebrow: h.expEyebrow, title: h.expTitle, align: 'center', id: 'exp-title' })}
      <ol class="moments">
        ${h.experience.map((m, i) => `<li class="moment${i % 2 ? ' moment--alt' : ''}">
          <figure class="moment__media" data-reveal="img">${img(m.img, { alt: '', sizes: '(min-width: 900px) 52vw, 100vw' })}</figure>
          <div class="moment__copy" data-reveal>
            <p class="moment__time"><span>0${i + 1}</span>${caps(m.time)}</p>
            <h3 class="display-3">${m.title}</h3>
            <p>${m.text}</p>
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>`;

  const amenities = `<section class="section section--deep amen" aria-labelledby="amen-title">
    <div class="container">
      <div class="split-head">
        ${sectionHead({ eyebrow: h.amenEyebrow, title: h.amenTitle, id: 'amen-title' })}
        <div class="split-head__aside" data-reveal>
          <a class="link-arrow" href="${url('facilities', lang)}">${t.facilitiesPage.heading.replace(/<[^>]+>/g, '')} ${icon('arrow')}</a>
        </div>
      </div>
      <ul class="amen-grid">
        ${t.facilities.map(([ic, title, text], i) => `<li data-reveal style="--d:${i % 3}">${icon(ic, 'icon icon--lg')}<h3>${title}</h3><p>${text}</p></li>`).join('')}
      </ul>
    </div>
  </section>`;

  const reviews = `<section class="section reviews-section" aria-labelledby="rev-title">
    <div class="container">
      ${sectionHead({ eyebrow: h.reviewsEyebrow, title: h.reviewsTitle, id: 'rev-title' })}
      ${reviewsBlock(lang)}
    </div>
  </section>`;

  const gallery = `<section class="section section--tight" aria-labelledby="gal-title">
    <div class="container">
      ${sectionHead({ eyebrow: h.galleryEyebrow, title: h.galleryTitle, align: 'center', id: 'gal-title' })}
      <div class="mosaic">
        ${galleryKeys.map(([k, alt, cls], i) => galleryItem(k, alt ? alt[lang] : altFor(k), { group: 'home', index: i, cls, sizes: cls === 'g-wide' ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw' })).join('')}
      </div>
    </div>
  </section>`;

  const location = `<section class="section section--sand location" aria-labelledby="loc-title">
    <div class="container location__grid">
      <div class="location__copy">
        ${sectionHead({ eyebrow: h.locEyebrow, title: h.locTitle, id: 'loc-title' })}
        <div class="prose" data-reveal>${h.locText.map((p) => `<p>${p}</p>`).join('')}</div>
        <dl class="distances" data-reveal>
          ${h.distances.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </div>
      <div class="location__map" data-reveal="img">${mapEmbed(lang)}</div>
    </div>
  </section>`;

  const guides = `<section class="section" aria-labelledby="guides-title">
    <div class="container">
      <div class="split-head">
        ${sectionHead({ eyebrow: h.guidesEyebrow, title: h.guidesTitle, id: 'guides-title' })}
        <div class="split-head__aside" data-reveal><a class="link-arrow" href="${url('andros', lang)}">${t.androsPage.eyebrow} ${icon('arrow')}</a></div>
      </div>
      <div class="guide-rail" data-rail>
        ${guideOrder.map((g, i) => guideCard(g, lang, ctx.guideTitles[g], guideImages[g], { i, sizes: '(min-width: 900px) 30vw, 78vw' })).join('')}
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ lang, eyebrow: h.ctaEyebrow, title: h.ctaTitle, text: h.ctaText });

  return [hero, intro, apts, experience, amenities, reviews, gallery, location, guides, cta, lightbox(lang)].join('\n');
}
