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
  bookingUrl: 'https://aegeanseasonsapartments.reserve-online.net/',
  // Room codes used by the reserve-online booking engine (…/?room=D1APT)
  bookingRoomUrl: (code) => `https://aegeanseasonsapartments.reserve-online.net/?room=${code}`,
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
  season: { en: 'April – October', el: 'Απρίλιος – Οκτώβριος' },
  hours: { en: 'Daily 08:00 – 22:00', el: 'Καθημερινά 08:00 – 22:00' },
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/aegeanseasons/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61562509307773' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@aegeanseasons' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@aegeanseasons' },
    { id: 'pinterest', label: 'Pinterest', url: 'https://gr.pinterest.com/aegeanseasons/' },
    { id: 'x', label: 'X', url: 'https://x.com/aegeanseasons' },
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
  facilities: { en: '/facilities/', el: '/el/paroches/' },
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
