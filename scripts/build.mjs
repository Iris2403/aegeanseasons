// Renders the whole site into dist/: 15 pages × 2 languages, plus 404,
// sitemap.xml, robots.txt, fonts, styles, scripts and static files.
import { mkdir, writeFile, readFile, cp, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

import { SITE_URL, business, routes, url, redirects } from '../src/content/site.mjs';
import { strings } from '../src/content/strings.mjs';
import { apartments } from '../src/content/apartments.mjs';
import { loadImages, plain, srcOf } from '../src/templates/helpers.mjs';
import { layout } from '../src/templates/layout.mjs';
import { home } from '../src/templates/pages/home.mjs';
import { apartmentsPage, apartmentPage } from '../src/templates/pages/apartments.mjs';
import { androsPage, guidePage, contactPage, privacyPage, notFoundPage } from '../src/templates/pages/other.mjs';
import { guideOrder, guideHero, aptCode } from '../src/templates/components.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
// BASE_PATH serves the site from a sub-folder (GitHub Pages project sites live
// at /<repo>/). Templates write root-absolute paths; rebase() prefixes them.
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '').replace(/^(?=[^/])/, '/');
// NOINDEX=1 marks a preview copy so it never competes with the live domain in search.
const NOINDEX = process.env.NOINDEX === '1';
const rebase = (text) => !BASE ? text : text
  .replace(/(\s(?:href|src|action|content|data-[\w-]+)=")\/(?!\/)/g, `$1${BASE}/`)
  .replace(/(\ssrcset="[^"]*")/g, (m) => m.replace(/(^\s*srcset="|,\s*)\/(?!\/)/g, `$1${BASE}/`))
  .replace(/url\(\/(?!\/)/g, `url(${BASE}/`)
  .replace(/("src":\s*")\/(?!\/)/g, `$1${BASE}/`);
const LANGS = ['en', 'el'];

loadImages();
const articles = JSON.parse(await readFile(path.join(ROOT, 'src/content/articles.json'), 'utf8'));

// --------------------------------------------------------- static assets
for (const dir of ['assets', 'fonts']) await rm(path.join(DIST, dir), { recursive: true, force: true });
await mkdir(path.join(DIST, 'assets'), { recursive: true });
await cp(path.join(ROOT, 'public'), DIST, { recursive: true });
await cp(path.join(ROOT, 'src/fonts'), path.join(DIST, 'fonts'), { recursive: true });

const fontFaces = await buildFontFaces();
const css = fontFaces + (await readFile(path.join(ROOT, 'src/assets/styles.css'), 'utf8'));
const js = await readFile(path.join(ROOT, 'src/assets/main.js'), 'utf8');
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10);
await writeFile(path.join(DIST, 'assets/styles.css'), rebase(minifyCss(css)));
await writeFile(path.join(DIST, 'assets/main.js'), js);
const CSS_HASH = hash(css);
const JS_HASH = hash(js);

// --------------------------------------------------------- structured data
const lodging = (lang) => ({
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${SITE_URL}/#lodging`,
  name: 'Aegean Seasons Apartments',
  url: SITE_URL + url('home', lang),
  description: plain(strings[lang].home.description),
  email: business.email,
  image: [srcOf('property/facade', 1800), srcOf('apartments/d3-14', 1800), srcOf('andros/agios-petros-beach', 1800)].map((s) => SITE_URL + s),
  logo: `${SITE_URL}/favicon.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kato Agios Petros',
    addressLocality: 'Andros',
    addressRegion: 'Cyclades',
    addressCountry: 'GR',
  },
  hasMap: business.mapsUrl,
  numberOfRooms: 4,
  amenityFeature: ['Free Wi-Fi', 'Free parking', 'Air conditioning', 'Kitchen', 'Sea view', 'Washing machine', 'Wheelchair accessible apartment']
    .map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  sameAs: business.socials.map((s) => s.url),
});

const crumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(name), item: SITE_URL + href })),
});

const apartmentLd = (a, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Apartment',
  name: `Aegean Seasons ${aptCode(a, lang)} ${strings[lang].category[a.category]}`,
  url: SITE_URL + url(a.id, lang),
  description: a.text[lang][0],
  image: a.gallery.slice(0, 5).map(([k]) => SITE_URL + srcOf(k, 1800)),
  floorSize: { '@type': 'QuantitativeValue', value: a.size, unitCode: 'MTK' },
  occupancy: { '@type': 'QuantitativeValue', minValue: 1, maxValue: a.guests },
  numberOfRooms: 2,
  containedInPlace: { '@id': `${SITE_URL}/#lodging` },
  amenityFeature: Object.values(a.amenities).flat().map((k) => ({ '@type': 'LocationFeatureSpecification', name: strings[lang].amenity[k], value: true })),
});

// --------------------------------------------------------- pages
// First sentence: ends at . ! ? followed by a capital letter (so "49 τ.μ. στο" is not cut)
const firstSentence = (p) => p.match(/^.*?[.!?](?=\s+[A-ZΑ-ΩΆΈΉΊΌΎΏ]|$)/s)?.[0] ?? p;
const pages = [];
for (const lang of LANGS) {
  const t = strings[lang];
  const guideTitles = Object.fromEntries(guideOrder.map((g) => [g, articles[g][lang].title]));
  const ctx = { articles, guideTitles };
  const base = { lang, guideTitles };
  const homeCrumb = [t.nav.home, url('home', lang)];

  pages.push({ ...base, id: 'home', title: t.home.title, description: t.home.description, image: 'andros/agios-petros-beach',
    jsonld: [lodging(lang)], headerTone: 'dark', render: () => home(lang, ctx) });

  pages.push({ ...base, id: 'apartments', title: t.apartmentsPage.title, description: t.apartmentsPage.description, image: 'property/facade',
    jsonld: [crumbLd([homeCrumb, [t.nav.apartments, url('apartments', lang)]])], headerTone: 'dark', render: () => apartmentsPage(lang) });

  for (const a of apartments) {
    const code = aptCode(a, lang);
    pages.push({ ...base, id: a.id,
      title: `${code} · ${t.category[a.category]}, ${a.size} ${t.sqm} · Aegean Seasons, ${lang === 'el' ? 'Άνδρος' : 'Andros'}`,
      description: `${code} – ${t.category[a.category]}, ${a.size} ${t.sqm}, ${t.floor[a.floor].toLowerCase()}, ${t.view[a.view].toLowerCase()}. ${t.guestsUpTo(a.guests)}. ${firstSentence(a.text[lang][1])}`,
      image: a.cover,
      jsonld: [apartmentLd(a, lang), crumbLd([homeCrumb, [t.nav.apartments, url('apartments', lang)], [code, url(a.id, lang)]])],
      headerTone: 'light', render: () => apartmentPage(a, lang) });
  }

  pages.push({ ...base, id: 'andros', title: t.androsPage.title, description: t.androsPage.description, image: 'andros/chora',
    jsonld: [crumbLd([homeCrumb, [t.androsPage.eyebrow, url('andros', lang)]])], headerTone: 'dark', render: () => androsPage(lang, ctx) });

  for (const g of guideOrder) {
    const art = articles[g][lang];
    const firstP = art.blocks.find((b) => b.p && plain(b.p).length > 80)?.p ?? '';
    pages.push({ ...base, id: g, title: `${art.title} · ${plain(art.subtitle)} · Aegean Seasons`,
      description: plain(firstP).slice(0, 158).replace(/\s+\S*$/, '') + '…', image: guideHero[g],
      jsonld: [crumbLd([homeCrumb, [t.androsPage.eyebrow, url('andros', lang)], [art.title, url(g, lang)]]), {
        '@context': 'https://schema.org', '@type': 'Article', headline: plain(`${art.title}: ${art.subtitle}`),
        image: SITE_URL + srcOf(guideHero[g], 1800), inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#lodging` }, mainEntityOfPage: SITE_URL + url(g, lang),
      }],
      headerTone: 'dark', render: () => guidePage(g, lang, ctx) });
  }

  pages.push({ ...base, id: 'contact', title: t.contactPage.title, description: t.contactPage.description, image: 'property/whitewash',
    jsonld: [crumbLd([homeCrumb, [t.nav.contact, url('contact', lang)]])], headerTone: 'dark', render: () => contactPage(lang) });

  pages.push({ ...base, id: 'privacy', title: t.privacyPage.title, description: t.privacyPage.description,
    headerTone: 'light', render: () => privacyPage(lang, ctx) });
}

const finalize = (html) => rebase(html.replace('__CSS_HASH__', CSS_HASH).replace('__JS_HASH__', JS_HASH));

for (const page of pages) {
  const html = finalize(layout(NOINDEX ? { ...page, noindex: true } : page, page.render()));
  const file = path.join(DIST, url(page.id, page.lang), 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

// 404 (English, with a link to Greek) at /404.html, Greek at /el/404.html
for (const lang of LANGS) {
  const t = strings[lang];
  const guideTitles = Object.fromEntries(guideOrder.map((g) => [g, articles[g][lang].title]));
  const html = finalize(layout({ lang, id: null, guideTitles, title: t.notFound.title, description: t.notFound.text, headerTone: 'dark', noindex: true }, notFoundPage(lang)));
  await writeFile(path.join(DIST, lang === 'en' ? '404.html' : 'el/404.html'), html);
}

// --------------------------------------------------------- redirects
// Pages that moved: a tiny page that forwards at once (search engines read the
// canonical and the refresh as a permanent move). Apache also 301s these, see .htaccess.
for (const r of redirects) {
  for (const lang of LANGS) {
    const to = r.to(lang);
    const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>Aegean Seasons</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE_URL}${to}">
<meta http-equiv="refresh" content="0; url=${BASE}${to}">
<script>location.replace('${BASE}${to}')</script>
</head><body><p><a href="${to}">Aegean Seasons</a></p></body></html>
`;
    const file = path.join(DIST, r.from[lang], 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, rebase(html));
  }
}

// --------------------------------------------------------- sitemap & robots
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(routes).flatMap((id) => LANGS.map((lang) => `  <url>
    <loc>${SITE_URL}${url(id, lang)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${url(id, 'en')}"/>
    <xhtml:link rel="alternate" hreflang="el" href="${SITE_URL}${url(id, 'el')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${url(id, 'en')}"/>
  </url>`)).join('\n')}
</urlset>
`;
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
await writeFile(path.join(DIST, 'robots.txt'), NOINDEX
  ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const manifest = path.join(DIST, 'site.webmanifest');
await writeFile(manifest, rebase(await readFile(manifest, 'utf8')));
// GitHub Pages: serve files as-is (no Jekyll processing)
await writeFile(path.join(DIST, '.nojekyll'), '');

console.log(`html: ${pages.length} pages + 2 × 404 written to dist/`);

// --------------------------------------------------------- helpers
async function buildFontFaces() {
  const ranges = {
    latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
    'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
    greek: 'U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF',
  };
  const files = await readdir(path.join(ROOT, 'src/fonts'));
  return files.filter((f) => f.endsWith('.woff2')).map((f) => {
    const m = f.match(/^(noto-serif-display|manrope)-(latin-ext|latin|greek)-(\d+)-(normal|italic)\.woff2$/);
    if (!m) return '';
    const [, fam, subset, weight, style] = m;
    const family = fam === 'manrope' ? 'Manrope' : 'Noto Serif Display';
    return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url(/fonts/${f}) format('woff2');unicode-range:${ranges[subset]}}\n`;
  }).join('');
}

function minifyCss(s) {
  return s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n+/g, '\n')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}
