// Business facts, taken from the previous aegeanseasons.gr website.
// Edit here and rebuild: every page reads from this file.

// Public origin used for canonical URLs, hreflang, Open Graph and the sitemap.
// Override with SITE_URL (and BASE_PATH, see scripts/build.mjs) for other hosts,
// e.g. GitHub Pages: SITE_URL=https://iris2403.github.io/aegeanseasons
export const SITE_URL = (process.env.SITE_URL || 'https://aegeanseasons.gr').replace(/\/$/, '');

export const business = {
  name: 'Aegean Seasons',
  legalName: 'Aegean Seasons Apartments',
  email: 'info@aegeanseasons.gr',
  // The contact form sends through FormSubmit (formsubmit.co), which forwards
  // each message to this address. The very first message triggers a one-time
  // confirmation email from FormSubmit to info@: click its link to switch it on.
  formEndpoint: 'https://formsubmit.co/info@aegeanseasons.gr',
  // Terms of stay are the same as on Booking.com: the "Terms of stay" button on
  // every apartment page opens the listing (empty it to hide the button).
  termsUrl: {
    en: 'https://www.booking.com/hotel/gr/aegean-seasons.en-gb.html',
    el: 'https://www.booking.com/hotel/gr/aegean-seasons.el.html',
  },
  mapsUrl: 'https://maps.app.goo.gl/f1SyCjv4tjpEgC7C6',
  mapsProfileUrl: 'https://maps.app.goo.gl/qBqSxHoMRtRdWjdV7',
  mapEmbed: 'https://www.google.com/maps/d/u/0/embed?mid=15JBBgdrDFSh1rv95VnIbIpi2LLIm5yY&ehbc=2E312F&noprof=1',
  gemi: '151808801000',
  mhte: '1331283.001',
  founded: 2024,
  address: {
    en: 'Kato Agios Petros, Andros, Cyclades, Greece',
    el: 'Κάτω Άγιος Πέτρος, Άνδρος, Κυκλάδες, Ελλάδα',
    locality: 'Agios Petros',
    region: 'Andros, Cyclades',
    postalCountry: 'GR',
  },
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/aegeanseasons/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61562509307773' },
  ],
  espaPdf: { en: '/docs/espa-tourismos-en.pdf', el: '/docs/espa-tourismos-el.pdf' },
  androsRoutesUrl: 'https://www.androsroutes.gr/',
};

// Every page, with its URL in each language. URLs are those of the previous
// site, so existing links and search rankings keep working.
export const routes = {
  home: { en: '/', el: '/el/' },
  apartments: { en: '/our-apartments/', el: '/el/ta-diamerismata-mas/' },
  d1: { en: '/our-apartments/d1-standard-apartment/', el: '/el/ta-diamerismata-mas/d1-standard-diamerisma/' },
  d2: { en: '/our-apartments/d2-standard-apartment/', el: '/el/ta-diamerismata-mas/d2-standard-diamerisma/' },
  d3: { en: '/our-apartments/d3-standard-apartment/', el: '/el/ta-diamerismata-mas/d3-standard-diamerisma/' },
  d4: { en: '/our-apartments/d4-standard-apartment/', el: '/el/ta-diamerismata-mas/d4-standard-diamerisma/' },
  andros: { en: '/andros-island/', el: '/el/to-nisi-tis-androy/' },
  'agios-petros': { en: '/agios-petros/', el: '/el/agios-petros/' },
  gavrio: { en: '/gavrio/', el: '/el/gayrio/' },
  batsi: { en: '/batsi/', el: '/el/mpatsi/' },
  korthi: { en: '/korthi/', el: '/el/korthi/' },
  chora: { en: '/chora-of-andros/', el: '/el/chora-androy/' },
  'andros-routes': { en: '/andros-routes/', el: '/el/andros-routes/' },
  contact: { en: '/contact-us/', el: '/el/epikoinonia/' },
  privacy: { en: '/cookies-privacy-policy/', el: '/el/cookies-politiki-aporritoy/' },
};

export const url = (id, lang) => routes[id][lang];

// Old addresses that now live inside another page. The build writes a small
// page at each one that forwards visitors (and search engines) to the new place.
export const redirects = [
  // Facilities is now a section of "The Stay" (the home page)
  { from: { en: '/facilities/', el: '/el/paroches/' }, to: (lang) => url('home', lang) + '#facilities' },
];
