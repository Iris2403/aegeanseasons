import { business, url, SITE_URL } from '../../content/site.mjs';
import { strings } from '../../content/strings.mjs';
import { img, icon, caps } from '../helpers.mjs';
import {
  pageHero, sectionHead, ctaBanner, mapEmbed, guideCard, guideImages, guideHero, guideOrder,
  galleryItem, lightbox,
} from '../components.mjs';

// ------------------------------------------------------------ Andros hub
export function androsPage(lang, ctx) {
  const t = strings[lang];
  const p = t.androsPage;
  const [first, ...rest] = guideOrder;
  return [
    pageHero({ lang, eyebrow: p.eyebrow, title: p.heading, lead: p.lead, image: 'andros/chora', size: 'large' }),
    `<section class="section" aria-label="${p.eyebrow}">
      <div class="container">
        <a class="feature-guide" href="${url(first, lang)}" data-reveal>
          <div class="feature-guide__media">${img(guideImages[first], { alt: '', sizes: '(min-width: 900px) 60vw, 100vw' })}</div>
          <div class="feature-guide__copy">
            <p class="eyebrow">${caps(t.guideMeta[first].distance)}</p>
            <h2 class="display-2">${ctx.guideTitles[first]}</h2>
            <p class="lead">${ctx.articles[first][lang].subtitle}</p>
            <p>${t.guideMeta[first].blurb}</p>
            <span class="link-arrow">${t.readMore} ${icon('arrow')}</span>
          </div>
        </a>
        <div class="guide-grid">
          ${rest.map((g, i) => guideCard(g, lang, ctx.guideTitles[g], guideImages[g], { i })).join('')}
        </div>
      </div>
    </section>`,
    `<section class="section section--sand location" aria-labelledby="loc-title">
      <div class="container location__grid">
        <div class="location__copy">
          ${sectionHead({ eyebrow: t.home.locEyebrow, title: t.home.locTitle, id: 'loc-title' })}
          <div class="prose" data-reveal>${t.home.locText.map((x) => `<p>${x}</p>`).join('')}</div>
          <dl class="distances" data-reveal>${t.home.distances.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </div>
        <div class="location__map" data-reveal="img">${mapEmbed(lang)}</div>
      </div>
    </section>`,
    ctaBanner({ lang, eyebrow: t.home.ctaEyebrow, title: t.guide.stayTitle, text: t.guide.stayText }),
  ].join('\n');
}

// ------------------------------------------------------------ guide article
function blocksToHtml(blocks, lang, group) {
  let imgIndex = 0;
  return blocks.map((b) => {
    if (b.h) return `<h2 class="display-3">${b.h}</h2>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    if (b.img) return `<figure class="article__figure" data-reveal="img">${galleryItem(b.img, '', { group, index: imgIndex++, sizes: '(min-width: 1100px) 1000px, 100vw' })}</figure>`;
    return '';
  }).join('\n');
}

export function guidePage(id, lang, ctx) {
  const t = strings[lang];
  const art = ctx.articles[id][lang];
  const next = guideOrder[(guideOrder.indexOf(id) + 1) % guideOrder.length];
  const crumbs = [[t.nav.home, url('home', lang)], [t.androsPage.eyebrow, url('andros', lang)], [art.title, '']];
  let blocks = art.blocks;
  if (id === 'andros-routes') blocks = [{ img: 'andros/andros-routes-map' }, ...blocks];
  const extra = id === 'andros-routes'
    ? `<p><a class="link-arrow" href="${business.androsRoutesUrl}" rel="noopener">${t.guide.routesSite} ${icon('external')}</a></p>`
    : '';

  return [
    pageHero({ lang, eyebrow: t.guideMeta[id].distance, title: art.title, lead: art.subtitle, image: guideHero[id], size: 'large', crumbs }),
    `<article class="section article">
      <div class="container article__grid">
        <div class="article__body prose prose--article">
          ${blocksToHtml(blocks, lang, id)}
          ${extra}
        </div>
        <aside class="article__aside">
          <div class="stay-card">
            ${img('apartments/d3-14', { alt: '', sizes: '320px' })}
            <h2 class="display-3">${t.guide.stayTitle}</h2>
            <p>${t.guide.stayText}</p>
            <a class="btn btn--solid btn--block" href="${url('apartments', lang)}">${t.explore} ${icon('arrow')}</a>
          </div>
        </aside>
      </div>
    </article>`,
    `<section class="section section--sand section--tight" aria-label="${t.guide.next}">
      <div class="container next-guide">
        <a class="link-arrow link-arrow--back" href="${url('andros', lang)}">${icon('arrowLeft')} ${t.guide.back}</a>
        <a class="next-guide__card" href="${url(next, lang)}">
          <span class="eyebrow">${caps(t.guide.next)}</span>
          <span class="display-3">${ctx.guideTitles[next]}</span>
          ${icon('arrow')}
        </a>
      </div>
    </section>`,
    ctaBanner({ lang, eyebrow: t.home.ctaEyebrow, title: t.home.ctaTitle, text: t.home.ctaText }),
    lightbox(lang),
  ].join('\n');
}

// ------------------------------------------------------------ contact
export function contactPage(lang) {
  const t = strings[lang];
  const c = t.contactPage;
  return [
    pageHero({ lang, eyebrow: c.eyebrow, title: c.heading, image: 'property/whitewash', size: 'small' }),
    `<section class="section" aria-label="${c.eyebrow}">
      <div class="container contact">
        <div class="contact__info" data-reveal>
          <dl class="contact__list">
            <div><dt>${icon('mail')}${c.email}</dt><dd><a href="mailto:${business.email}">${business.email}</a></dd></div>
            <div><dt>${icon('pin')}${c.visit}</dt><dd><a href="${business.mapsUrl}" rel="noopener">${business.address[lang]}</a></dd></div>
          </dl>
          <p class="eyebrow">${caps(c.follow)}</p>
          <ul class="socials socials--dark">
            ${business.socials.map((s) => `<li><a href="${s.url}" rel="noopener" aria-label="${s.label}">${icon(s.id)}</a></li>`).join('')}
          </ul>
        </div>
        <form class="contact__form" action="${business.formEndpoint}" method="post" data-contact-form data-to="${business.email}" data-subject="${c.subject}" data-reveal>
          <h2 class="display-3">${c.formTitle}</h2>
          <input type="hidden" name="_subject" value="${c.subject}">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="${SITE_URL}${url('contact', lang)}?sent=1">
          <p class="field--trap" aria-hidden="true"><label>Leave empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></p>
          <div class="field">
            <label for="c-name">${c.name}</label>
            <input id="c-name" name="name" type="text" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="c-email">${c.yourEmail}</label>
            <input id="c-email" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label for="c-msg">${c.message}</label>
            <textarea id="c-msg" name="message" rows="6" required></textarea>
          </div>
          <button class="btn btn--solid" type="submit" data-sending="${c.sending}">${c.send} ${icon('arrow')}</button>
          <p class="form-status" role="status" aria-live="polite" data-form-status data-ok="${c.sent}" data-fail="${c.failed}"></p>
        </form>
      </div>
    </section>`,
    `<section class="section section--sand section--tight" aria-labelledby="map-title">
      <div class="container">
        ${sectionHead({ eyebrow: t.home.locEyebrow, title: c.mapTitle, id: 'map-title' })}
        ${mapEmbed(lang)}
      </div>
    </section>`,
  ].join('\n');
}

// ------------------------------------------------------------ legal
export function privacyPage(lang, ctx) {
  const art = ctx.articles.privacy[lang];
  const blocks = art.blocks.map((b) => {
    if (b.p && /^<strong>[^<]+<\/strong>$/.test(b.p)) return `<h2 class="display-3">${b.p.replace(/<\/?strong>/g, '')}</h2>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.h) return `<h2 class="display-3">${b.h}</h2>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    return '';
  }).join('\n');
  return `<section class="section legal">
    <div class="container container--narrow">
      <h1 class="display-1">${art.title}</h1>
      <div class="prose prose--article">${blocks}</div>
    </div>
  </section>`;
}

export function notFoundPage(lang) {
  const t = strings[lang].notFound;
  return `<section class="not-found">
    <div class="not-found__media">${img('andros/agios-petros-sunset', { alt: '', eager: true })}</div>
    <div class="container not-found__content">
      <p class="eyebrow">404</p>
      <h1 class="display-1">${t.heading}</h1>
      <p class="lead">${t.text}</p>
      <div class="btn-row">
        <a class="btn btn--light" href="${url('home', lang)}">${t.home}</a>
        <a class="btn btn--ghost-light" href="${url('home', lang === 'en' ? 'el' : 'en')}">${strings[lang].otherLangLabel}</a>
      </div>
    </div>
  </section>`;
}

