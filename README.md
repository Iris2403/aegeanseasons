# Aegean Seasons: website

The bilingual (English / Ελληνικά) website of **Aegean Seasons Apartments**: four apartments opposite
Agios Petros beach, Andros, Cyclades.

This is a complete redesign of the previous WordPress/Elementor site. It is a fast, dependency-free static site,
generated from plain content files, with every URL of the old site kept so links and search rankings carry over.

## Quick start

```bash
npm install
```

```bash
npm run build
```

```bash
npm run serve
```

Then open http://localhost:8080/. `npm run check` verifies every internal link, image, title and description in `dist/`.

`npm run build` encodes the responsive images (the first run takes about a minute; later runs reuse the cache) and
renders all pages into `dist/`. Run `npm run build:html` after text-only changes.

## Deploying

Upload the **contents of `dist/`** to the web root. For Apache hosting, `dist/.htaccess` is included: HTTPS and
bare-domain redirects, trailing slashes, language-aware 404 pages, long-term caching and compression.
Any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) works too: serve `404.html` for missing pages.

### GitHub Pages

`.github/workflows/pages.yml` builds, checks and deploys the site on every push, to
`https://<owner>.github.io/<repo>/`. One-time setup: **Settings → Pages → Build and deployment → Source:
GitHub Actions**. That copy is built with:

- `SITE_URL`: the public origin used for canonical/hreflang/Open Graph/sitemap URLs.
- `BASE_PATH`: the sub-folder the site lives in (`/<repo>`). All internal links, images, fonts and the manifest are prefixed.
- `NOINDEX=1`: `noindex` on every page and `Disallow: /` in robots.txt, so the preview never competes with
  aegeanseasons.gr in search. Drop it (and `BASE_PATH`) if Pages ever serves the real domain.

To try a sub-folder build locally: `SITE_URL=https://example.github.io/aegeanseasons BASE_PATH=/aegeanseasons npm run build && BASE_PATH=/aegeanseasons npm run check`.

## Where things are

| What | File |
| --- | --- |
| Business facts: email, address, socials, terms-of-stay link, registration numbers, moved addresses | `src/content/site.mjs` |
| Page URLs in each language | `src/content/site.mjs` (`routes`) |
| Apartments: size, floor, view, beds, photos and captions, descriptions | `src/content/apartments.mjs` |
| All interface and editorial copy in EN and EL, guest reviews | `src/content/strings.mjs` |
| Andros guides (Agios Petros, Gavrio, Batsi, Korthi, Chora, Andros Routes) and the privacy policy | `src/content/articles.json` |
| Photos (originals) | `src/photos/` |
| Page templates | `src/templates/` |
| Design system | `src/assets/styles.css` |
| Interactions | `src/assets/main.js` |
| Static files: ESPA documents, badges, favicon, `.htaccess` | `public/` |

To add a photo, drop it in `src/photos/<folder>/` and refer to it as `'<folder>/<name>'` (no extension).

## Design

* **Palette:** warm ivory, deep Aegean blue, sky blue, sand, stone, olive, with a clay accent.
* **Type:** Noto Serif Display (light, with italics) for headings and Manrope for text. Both are self-hosted
  and include full Greek support. Greek capitals drop their accents, following Greek typographic convention.
* **Logo:** the Aegean Seasons wave-lines mark, redrawn as SVG above a serif wordmark.
* **Motion:** soft image reveals, a slow hero zoom, gentle parallax and cross-page fades.
  All of it is switched off for visitors who prefer reduced motion.

## What carries over from the old site

* **Content:** all apartment facts, amenities, guest reviews, island guides, the privacy policy, contact
  details, Facebook and Instagram, G.E.MI. and MHTE numbers.
* **Badges:** the ESPA banner and documents (a co-funding publicity requirement) and the Andros Routes
  supporter badge.
* **URLs:** every English (`/our-apartments/d1-standard-apartment/`) and Greek
  (`/el/ta-diamerismata-mas/d1-standard-diamerisma/`) address. The old Facilities pages
  (`/facilities/`, `/el/paroches/`) forward to the Facilities section of the Apartments page.

## What works differently

* **No online booking:** the site has no booking forms, booking buttons, prices, season or opening hours.
  Guests get in touch by email or the contact form. Each apartment page has a "Questions about D1?" card;
  its "Terms of stay" button opens the Booking.com listing (`termsUrl` in `src/content/site.mjs`).
* **Tabs:** The Stay (the home page), Apartments (`/our-apartments/`, with the facilities below the four
  apartments) and Andros. Each apartment keeps its own page to send to guests.

* **Contact form:** the old form posted to WordPress. The new one sends through FormSubmit (formsubmit.co),
  which emails each message to info@aegeanseasons.gr with the visitor's address as reply-to. The first
  message ever sent triggers a one-time confirmation email from FormSubmit to info@: click its link once.
  The endpoint is `formEndpoint` in `src/content/site.mjs`.
* **Google Map:** loads only when a visitor asks for it. The site sets no cookies and loads no third-party
  content by default, so the old cookie banner was removed. Revisit this if you add analytics.

## Pending (waiting on the owners)

* **Privacy policy:** to be rewritten from scratch. The current text comes from the old site and does not
  mention the contact form's service (FormSubmit).
* **Terms of stay:** our own terms are on the way. Until then the "Terms of stay" button on each apartment
  page opens the Booking.com listing (`termsUrl` in `src/content/site.mjs`).
* **Cover photo:** the home page hero will probably change to a photo of the property.
* **Footer registration numbers:** G.E.MI. and MHTE numbers, and their translations, still to be confirmed
  (`footer.reg` in `src/content/strings.mjs`).

## SEO & accessibility

Every page has its own title, description, canonical URL and `hreflang` pair (EN ↔ EL, with English as
`x-default`), plus Open Graph tags. Structured data covers `LodgingBusiness`, `Apartment`, `Article` and
breadcrumbs. The build writes `sitemap.xml` (with language alternates) and `robots.txt`.

Pages use semantic landmarks, a skip link, keyboard-accessible menus and gallery, visible focus states and
alt text on content images. Lighthouse (mobile): Performance 95, Accessibility 97–100, Best Practices 100, SEO 100.
